import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { withAuth } from "@/lib/auth/middleware";
import { ObjectId } from "mongodb";

async function getHandler(request) {
  try {
    const db = await getDatabase();
    const conversationsCollection = getCollection(db, COLLECTIONS.CONVERSATIONS);

    const { role, userId, email } = request.user;

    let query = {};

    if (role === "farmer") {
      query = {
        $or: [
          { farmerEmail: email },
          { type: "farmer-farmer", buyerEmail: email },
        ],
      };
    } else if (role === "buyer") {
      query = { buyerId: new ObjectId(userId) };
    } else {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const conversations = await conversationsCollection
      .find(query)
      .sort({ lastMessageAt: -1 })
      .toArray();

    // Shape for frontend — add otherName/otherPhoto based on role
    const shaped = conversations.map((c) => {
      const farmerSide = role === "farmer" && c.farmerEmail === email;
      return {
        ...c,
        otherName: role === "farmer" && farmerSide ? c.buyerName : c.farmerName,
        otherPhoto: role === "farmer" && farmerSide ? c.buyerPhoto : c.farmerPhoto,
        unreadCount: farmerSide ? c.unreadForFarmer : c.unreadForBuyer,
      };
    });

    return NextResponse.json({ conversations: shaped });
  } catch (error) {
    console.error("GET /api/messages/conversations error:", error);
    return NextResponse.json(
      { error: "Failed to load conversations" },
      { status: 500 }
    );
  }
}

export const GET = withAuth(getHandler, ["farmer", "buyer"]);

async function postHandler(request) {
  try {
    const { role, userId } = request.user;
    if (role !== "farmer" || !ObjectId.isValid(userId)) {
      return NextResponse.json(
        { error: "Only farmers can start farmer conversations" },
        { status: 403 },
      );
    }

    const { targetId, targetRole } = await request.json();
    if (targetRole !== "farmer" || !ObjectId.isValid(targetId)) {
      return NextResponse.json(
        { error: "A valid farmer target is required" },
        { status: 400 },
      );
    }

    const initiatorId = new ObjectId(userId);
    const targetObjectId = new ObjectId(targetId);
    if (initiatorId.equals(targetObjectId)) {
      return NextResponse.json(
        { error: "You cannot start a conversation with yourself" },
        { status: 400 },
      );
    }

    const db = await getDatabase();
    const users = getCollection(db, COLLECTIONS.USERS);
    const conversations = getCollection(db, COLLECTIONS.CONVERSATIONS);
    const [initiator, target] = await Promise.all([
      users.findOne(
        { _id: initiatorId, role: "farmer" },
        { projection: { name: 1, email: 1, image: 1, photoURL: 1 } },
      ),
      users.findOne(
        { _id: targetObjectId, role: "farmer" },
        { projection: { name: 1, email: 1, image: 1, photoURL: 1 } },
      ),
    ]);

    if (!initiator || !target) {
      return NextResponse.json({ error: "Farmer not found" }, { status: 404 });
    }

    const existing = await conversations.findOne({
      type: "farmer-farmer",
      $or: [
        { farmerId: initiatorId, buyerId: targetObjectId },
        { farmerId: targetObjectId, buyerId: initiatorId },
      ],
    });
    if (existing) {
      return NextResponse.json({
        success: true,
        _id: existing._id.toString(),
      });
    }

    const now = new Date();
    const conversation = {
      type: "farmer-farmer",
      farmerId: initiatorId,
      farmerEmail: initiator.email,
      farmerName: initiator.name || "Farmer",
      farmerPhoto: initiator.photoURL || initiator.image || null,
      buyerId: targetObjectId,
      buyerEmail: target.email,
      buyerName: target.name || "Farmer",
      buyerPhoto: target.photoURL || target.image || null,
      lastMessage: "",
      lastMessageAt: now,
      unreadForFarmer: 0,
      unreadForBuyer: 0,
      createdAt: now,
    };

    const result = await conversations.insertOne(conversation);
    return NextResponse.json(
      { success: true, _id: result.insertedId.toString() },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/messages/conversations error:", error);
    return NextResponse.json(
      { error: "Failed to start conversation" },
      { status: 500 },
    );
  }
}

export const POST = withAuth(postHandler, ["farmer"]);