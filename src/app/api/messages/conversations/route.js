import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { withAuth } from "@/lib/auth/middleware";
import { ObjectId } from "mongodb";

async function getConversationCollections() {
  const db = await getDatabase();

  return {
    conversationsCollection: getCollection(
      db,
      COLLECTIONS.CONVERSATIONS,
    ),
    usersCollection: getCollection(db, COLLECTIONS.USERS),
  };
}

function getConversationQuery(role, userId, email) {
  if (role === "farmer") {
    return {
      $or: [
        { farmerEmail: email },
        { type: "farmer-farmer", buyerEmail: email },
      ],
    };
  }

  if (role === "buyer") {
    return { buyerId: new ObjectId(userId) };
  }

  return null;
}

function shapeConversation(conversation, role, email) {
  // Farmer-farmer conversations can place the signed-in farmer on either side.
  const isFarmerInitiator =
    role === "farmer" && conversation.farmerEmail === email;

  return {
    ...conversation,
    otherName:
      role === "farmer" && isFarmerInitiator
        ? conversation.buyerName
        : conversation.farmerName,
    otherPhoto:
      role === "farmer" && isFarmerInitiator
        ? conversation.buyerPhoto
        : conversation.farmerPhoto,
    unreadCount: isFarmerInitiator
      ? conversation.unreadForFarmer
      : conversation.unreadForBuyer,
  };
}

async function getHandler(request) {
  try {
    const { conversationsCollection } =
      await getConversationCollections();
    const { role, userId, email } = request.user;
    const query = getConversationQuery(role, userId, email);

    if (!query) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const conversations = await conversationsCollection
      .find(query)
      .sort({ lastMessageAt: -1 })
      .toArray();

    // Shape conversations for the frontend with the "other" participant and unread count.
    const shaped = conversations.map((conversation) =>
      shapeConversation(conversation, role, email),
    );

    return NextResponse.json({ conversations: shaped });
  } catch (error) {
    console.error("GET /api/messages/conversations error:", error);
    return NextResponse.json(
      { error: "Failed to load conversations" },
      { status: 500 },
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

    const { conversationsCollection, usersCollection } =
      await getConversationCollections();
    const [initiator, target] = await Promise.all([
      usersCollection.findOne(
        { _id: initiatorId, role: "farmer" },
        { projection: { name: 1, email: 1, image: 1, photoURL: 1 } },
      ),
      usersCollection.findOne(
        { _id: targetObjectId, role: "farmer" },
        { projection: { name: 1, email: 1, image: 1, photoURL: 1 } },
      ),
    ]);

    if (!initiator || !target) {
      return NextResponse.json(
        { error: "Farmer not found" },
        { status: 404 },
      );
    }

    // Find either participant orientation so starting the chat twice reuses it.
    const existing = await conversationsCollection.findOne({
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

    const result =
      await conversationsCollection.insertOne(conversation);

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
