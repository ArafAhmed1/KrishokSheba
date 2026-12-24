import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { withAuth } from "@/lib/auth/middleware";
import { ObjectId } from "mongodb";

async function getSeenCollections() {
  const db = await getDatabase();

  return {
    conversationsCollection: getCollection(
      db,
      COLLECTIONS.CONVERSATIONS,
    ),
    messagesCollection: getCollection(db, COLLECTIONS.MESSAGES),
  };
}

function getUnreadField(conversation, user) {
  const { role, userId, email } = user;

  if (role === "farmer" && conversation.farmerEmail === email) {
    return "unreadForFarmer";
  }

  if (
    role === "farmer" &&
    conversation.type === "farmer-farmer" &&
    conversation.buyerEmail === email
  ) {
    return "unreadForBuyer";
  }

  if (
    role === "buyer" &&
    conversation.buyerId?.toString() === userId
  ) {
    return "unreadForBuyer";
  }

  return null;
}

async function patchHandler(request, { params }) {
  try {
    const { id: conversationId } = await params;

    if (!ObjectId.isValid(conversationId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const { conversationsCollection, messagesCollection } =
      await getSeenCollections();
    const conversation = await conversationsCollection.findOne({
      _id: new ObjectId(conversationId),
    });

    if (!conversation) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const unreadField = getUnreadField(conversation, request.user);
    if (!unreadField) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Reset the unread counter for the participant who opened the conversation.
    await conversationsCollection.updateOne(
      { _id: new ObjectId(conversationId) },
      { $set: { [unreadField]: 0 } },
    );

    // Mark all messages not sent by this user as seen.
    await messagesCollection.updateMany(
      {
        conversationId: new ObjectId(conversationId),
        senderEmail: { $ne: request.user.email },
        seen: false,
      },
      { $set: { seen: true, seenAt: new Date() } },
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PATCH seen error:", error);
    return NextResponse.json(
      { error: "Failed to mark as seen" },
      { status: 500 },
    );
  }
}

export const PATCH = withAuth(patchHandler, ["farmer", "buyer"]);
