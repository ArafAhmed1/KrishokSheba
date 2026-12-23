import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { withAuth } from "@/lib/auth/middleware";
import { ObjectId } from "mongodb";

// Verify the signed-in user belongs to this conversation.
function verifyAccess(conversation, role, userId, email) {
  if (role === "farmer") {
    return (
      conversation.farmerEmail === email ||
      (conversation.type === "farmer-farmer" &&
        conversation.buyerEmail === email)
    );
  }

  if (role === "buyer") {
    return conversation.buyerId?.toString() === userId;
  }

  return false;
}

async function getMessageCollections() {
  const db = await getDatabase();

  return {
    conversationsCollection: getCollection(
      db,
      COLLECTIONS.CONVERSATIONS,
    ),
    messagesCollection: getCollection(db, COLLECTIONS.MESSAGES),
    notificationsCollection: getCollection(
      db,
      COLLECTIONS.NOTIFICATIONS,
    ),
  };
}

async function findConversation(conversationsCollection, conversationId) {
  return conversationsCollection.findOne({
    _id: new ObjectId(conversationId),
  });
}

function forbiddenIfNeeded(conversation, requestUser) {
  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 },
    );
  }

  const { role, userId, email } = requestUser;
  if (!verifyAccess(conversation, role, userId, email)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return null;
}

// GET /api/messages/[conversationId]
async function getHandler(request, { params }) {
  try {
    const { id: conversationId } = await params;

    if (!ObjectId.isValid(conversationId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const { conversationsCollection, messagesCollection } =
      await getMessageCollections();
    const conversation = await findConversation(
      conversationsCollection,
      conversationId,
    );
    const accessError = forbiddenIfNeeded(conversation, request.user);
    if (accessError) return accessError;

    const messages = await messagesCollection
      .find({ conversationId: new ObjectId(conversationId) })
      .sort({ createdAt: 1 })
      .toArray();

    return NextResponse.json({ messages });
  } catch (error) {
    console.error("GET messages error:", error);
    return NextResponse.json(
      { error: "Failed to load messages" },
      { status: 500 },
    );
  }
}

// POST /api/messages/[conversationId]
async function postHandler(request, { params }) {
  try {
    const { id: conversationId } = await params;

    if (!ObjectId.isValid(conversationId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const {
      conversationsCollection,
      messagesCollection,
      notificationsCollection,
    } = await getMessageCollections();
    const { role, userId, email } = request.user;
    const { text } = await request.json();

    if (!text?.trim()) {
      return NextResponse.json(
        { error: "Message text is required" },
        { status: 400 },
      );
    }

    const conversation = await findConversation(
      conversationsCollection,
      conversationId,
    );
    const accessError = forbiddenIfNeeded(conversation, request.user);
    if (accessError) return accessError;

    // Determine sender info and the unread counter for the recipient.
    let senderName;
    let senderPhoto;
    let unreadField;
    let recipientEmail;

    if (
      role === "farmer" &&
      conversation.buyerEmail === email &&
      conversation.type === "farmer-farmer"
    ) {
      senderName = conversation.buyerName;
      senderPhoto = conversation.buyerPhoto;
      unreadField = "unreadForFarmer";
      recipientEmail = conversation.farmerEmail;
    } else if (role === "farmer") {
      senderName = conversation.farmerName;
      senderPhoto = conversation.farmerPhoto;
      unreadField = "unreadForBuyer";
      recipientEmail = conversation.buyerEmail;
    } else {
      senderName = conversation.buyerName;
      senderPhoto = conversation.buyerPhoto;
      unreadField = "unreadForFarmer";
      recipientEmail = conversation.farmerEmail;
    }

    const messageDoc = {
      conversationId: new ObjectId(conversationId),
      senderId: new ObjectId(userId),
      senderEmail: email,
      senderRole: role,
      senderName,
      senderPhoto,
      text: text.trim(),
      seen: false,
      reactions: [],
      createdAt: new Date(),
    };

    const result = await messagesCollection.insertOne(messageDoc);

    // Update the conversation preview and increment the recipient's unread count.
    await conversationsCollection.updateOne(
      { _id: new ObjectId(conversationId) },
      {
        $set: {
          lastMessage: text.trim(),
          lastMessageAt: new Date(),
        },
        $inc: { [unreadField]: 1 },
      },
    );

    // Notify the recipient.
    if (recipientEmail) {
      await notificationsCollection.insertOne({
        userEmail: recipientEmail,
        type: "NEW_MESSAGE",
        title: "New Message",
        message: `${senderName} sent you a message`,
        link:
          conversation.type === "farmer-farmer"
            ? `/farmer/messages?conversation=${conversationId}`
            : `/${role === "farmer" ? "buyer" : "farmer"}/messages`,
        isRead: false,
        createdAt: new Date(),
      });
    }

    return NextResponse.json(
      { success: true, message: { _id: result.insertedId, ...messageDoc } },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST message error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 },
    );
  }
}

export const GET = withAuth(getHandler, ["farmer", "buyer"]);
export const POST = withAuth(postHandler, ["farmer", "buyer"]);

// DELETE /api/messages/[conversationId]?messageId=xxx
async function deleteHandler(request, { params }) {
  try {
    const { id: conversationId } = await params;
    const url = new URL(request.url);
    const messageId = url.searchParams.get("messageId");

    if (!ObjectId.isValid(conversationId) || !ObjectId.isValid(messageId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const { conversationsCollection, messagesCollection } =
      await getMessageCollections();
    const conversation = await findConversation(
      conversationsCollection,
      conversationId,
    );
    const accessError = forbiddenIfNeeded(conversation, request.user);
    if (accessError) return accessError;

    // Find the message — only the sender can delete it.
    const message = await messagesCollection.findOne({
      _id: new ObjectId(messageId),
      conversationId: new ObjectId(conversationId),
    });

    if (!message) {
      return NextResponse.json(
        { error: "Message not found" },
        { status: 404 },
      );
    }

    if (message.senderEmail !== request.user.email) {
      return NextResponse.json(
        { error: "You can only delete your own messages" },
        { status: 403 },
      );
    }

    await messagesCollection.deleteOne({
      _id: new ObjectId(messageId),
    });

    // If the deleted message was the latest message, update the conversation preview.
    const lastMessage = await messagesCollection
      .find({ conversationId: new ObjectId(conversationId) })
      .sort({ createdAt: -1 })
      .limit(1)
      .toArray();

    await conversationsCollection.updateOne(
      { _id: new ObjectId(conversationId) },
      {
        $set: {
          lastMessage: lastMessage[0]?.text || "",
          lastMessageAt: lastMessage[0]?.createdAt || new Date(),
        },
      },
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE message error:", error);
    return NextResponse.json(
      { error: "Failed to delete message" },
      { status: 500 },
    );
  }
}

export const DELETE = withAuth(deleteHandler, ["farmer", "buyer"]);
