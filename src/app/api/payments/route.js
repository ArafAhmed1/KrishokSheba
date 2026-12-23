import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { initiateSSLCommerzPayment } from "@/lib/services/payment";
import { ObjectId } from "mongodb";

async function getPaymentsCollections() {
  const db = await getDatabase();

  return {
    paymentsCollection: getCollection(db, COLLECTIONS.PAYMENTS),
    ordersCollection: getCollection(db, COLLECTIONS.ORDERS),
  };
}

export async function GET(request) {
  try {
    const { paymentsCollection } = await getPaymentsCollections();
    const url = new URL(request.url);
    const buyerId = url.searchParams.get("buyerId");
    const farmerId = url.searchParams.get("farmerId");
    const limit = parseInt(url.searchParams.get("limit") || "20");

    const query = {};
    if (buyerId) query.buyerId = buyerId;
    if (farmerId) query.farmerId = farmerId;

    const payments = await paymentsCollection
      .find(query)
      .limit(limit)
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ payments, count: payments.length });
  } catch (error) {
    console.error("❌ Payments API error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { paymentsCollection, ordersCollection } =
      await getPaymentsCollections();
    const body = await request.json();
    const {
      orderId,
      cropId,
      cropTitle,
      cropCategory,
      quantity,
      amount,
      customer,
    } = body;

    if (!amount || !customer?.email) {
      return NextResponse.json(
        { success: false, error: "amount and customer.email are required" },
        { status: 400 },
      );
    }

    const tranId = `KN-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase()}`;

    const paymentRecord = {
      tranId,
      orderId: orderId || null,
      cropId: cropId || null,
      cropTitle: cropTitle || "Crop",
      cropCategory: cropCategory || "Agriculture",
      quantity: quantity || 1,
      amount: Number(amount),
      currency: "BDT",
      customer,
      status: "pending",
      gatewayStatus: null,
      gatewayData: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await paymentsCollection.insertOne(paymentRecord);

    if (orderId) {
      try {
        await ordersCollection.updateOne(
          { _id: new ObjectId(orderId) },
          {
            $set: {
              status: "awaiting_payment",
              tranId,
              updatedAt: new Date(),
            },
          },
        );
      } catch (_) {
        // Non-fatal if orderId is invalid.
      }
    }

    const gatewayURL = await initiateSSLCommerzPayment({
      amount: Number(amount),
      tranId,
      productName: cropTitle || "Crop",
      productCategory: cropCategory || "Agriculture",
      customer,
    });

    return NextResponse.json({ success: true, gatewayURL, tranId });
  } catch (error) {
    console.error("❌ Payments API error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 },
    );
  }
}