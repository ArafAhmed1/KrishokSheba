import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { withAuth } from "@/lib/auth/middleware";
import { ObjectId } from "mongodb";

async function getRequestCollections() {
  const db = await getDatabase();

  return {
    requestsCollection: getCollection(db, COLLECTIONS.MESSAGE_REQUESTS),
    usersCollection: getCollection(db, COLLECTIONS.USERS),
    notificationsCollection: getCollection(
      db,
      COLLECTIONS.NOTIFICATIONS,
    ),
  };
}

// GET /api/messages/requests
// Farmers see pending requests sent to them; buyers see their own sent requests and statuses.
async function getHandler(request) {
  try {
    const { requestsCollection } = await getRequestCollections();
    const { role, userId, email } = request.user;

    let query = {};

    if (role === "farmer") {
      // Farmer sees requests sent to them that are still pending.
      query = { farmerEmail: email, status: "pending" };
    } else if (role === "buyer") {
      // Buyer sees all of their own sent requests.
      query = { buyerId: new ObjectId(userId) };
    } else {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const requests = await requestsCollection
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ requests });
  } catch (error) {
    console.error("GET /api/messages/requests error:", error);
    return NextResponse.json(
      { error: "Failed to load requests" },
      { status: 500 },
    );
  }
}

// POST /api/messages/requests
// Buyers send a message request to a farmer.
async function postHandler(request) {
  try {
    const {
      requestsCollection,
      usersCollection,
      notificationsCollection,
    } = await getRequestCollections();
    const { role, userId, email } = request.user;

    if (role !== "buyer") {
      return NextResponse.json(
        { error: "Only buyers can send message requests" },
        { status: 403 },
      );
    }

    const { farmerId } = await request.json();

    if (!farmerId || !ObjectId.isValid(farmerId)) {
      return NextResponse.json(
        { error: "Valid farmerId is required" },
        { status: 400 },
      );
    }

    // Look up the target as an actual farmer account.
    const farmerObjectId = new ObjectId(farmerId);
    const farmer = await usersCollection.findOne({
      _id: farmerObjectId,
      role: "farmer",
    });

    if (!farmer) {
      return NextResponse.json(
        { error: "Farmer not found" },
        { status: 404 },
      );
    }

    const buyerObjectId = new ObjectId(userId);
    const buyer = await usersCollection.findOne(
      { _id: buyerObjectId },
      { projection: { name: 1, image: 1, photoURL: 1, email: 1 } },
    );

    // Block duplicate pending/approved requests to avoid repeated requests.
    const existing = await requestsCollection.findOne({
      farmerId: farmerObjectId,
      buyerId: buyerObjectId,
      status: { $in: ["pending", "approved"] },
    });

    if (existing) {
      const message =
        existing.status === "approved"
          ? "You already have an active conversation with this farmer"
          : "You already sent a request to this farmer — waiting for approval";

      return NextResponse.json({ error: message }, { status: 409 });
    }

    const requestDocument = {
      farmerId: farmerObjectId,
      farmerEmail: farmer.email,
      farmerName: farmer.name || "Farmer",
      farmerPhoto: farmer.photoURL || farmer.image || null,
      buyerId: buyerObjectId,
      buyerEmail: email,
      buyerName: buyer?.name || "Buyer",
      buyerPhoto: buyer?.photoURL || buyer?.image || null,
      status: "pending", // pending | approved | declined
      createdAt: new Date(),
    };

    const result =
      await requestsCollection.insertOne(requestDocument);

    // Notify the farmer of the new request.
    if (farmer.email) {
      await notificationsCollection.insertOne({
        userEmail: farmer.email,
        type: "MESSAGE_REQUEST",
        title: "New Message Request",
        message: `${buyer?.name || "A buyer"} wants to message you`,
        link: `/farmer/messages?tab=requests`,
        isRead: false,
        createdAt: new Date(),
      });
    }

    return NextResponse.json(
      { success: true, _id: result.insertedId, ...requestDocument },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/messages/requests error:", error);
    return NextResponse.json(
      { error: "Failed to send request" },
      { status: 500 },
    );
  }
}

export const GET = withAuth(getHandler, ["farmer", "buyer"]);
export const POST = withAuth(postHandler, ["buyer"]);
