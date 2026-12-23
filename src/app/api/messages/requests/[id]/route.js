import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { withAuth } from "@/lib/auth/middleware";
import { ObjectId } from "mongodb";

async function getRequestCollections() {
  const db = await getDatabase();

  return {
    requestsCollection: getCollection(db, COLLECTIONS.MESSAGE_REQUESTS),
    conversationsCollection: getCollection(
      db,
      COLLECTIONS.CONVERSATIONS,
    ),
    notificationsCollection: getCollection(
      db,
      COLLECTIONS.NOTIFICATIONS,
    ),
    usersCollection: getCollection(db, COLLECTIONS.USERS),
  };
}

async function parseAction(request) {
  try {
    const body = await request.json();
    return { action: body.action };
  } catch {
    return { error: "Invalid request body" };
  }
}

async function findOrCreateConversation({
  conversationsCollection,
  usersCollection,
  email,
  msgRequest,
  requestId,
}) {
  const farmerUser = await usersCollection.findOne(
    { email },
    { projection: { _id: 1, name: 1, image: 1, photoURL: 1 } },
  );

  // Reuse an existing farmer/buyer conversation instead of creating duplicates.
  const existing = await conversationsCollection.findOne({
    farmerId: farmerUser._id,
    buyerId: msgRequest.buyerId,
  });

  if (existing) {
    return existing;
  }

  const conversationDocument = {
    type: "farmer-buyer",
    farmerId: farmerUser._id,
    farmerEmail: email,
    farmerName: msgRequest.farmerName,
    farmerPhoto: msgRequest.farmerPhoto,
    buyerId: msgRequest.buyerId,
    buyerEmail: msgRequest.buyerEmail,
    buyerName: msgRequest.buyerName,
    buyerPhoto: msgRequest.buyerPhoto,
    lastMessage: "",
    lastMessageAt: new Date(),
    unreadForFarmer: 0,
    unreadForBuyer: 0,
    requestId: new ObjectId(requestId),
    createdAt: new Date(),
  };

  const result =
    await conversationsCollection.insertOne(conversationDocument);

  return {
    _id: result.insertedId,
    ...conversationDocument,
  };
}

async function patchHandler(request, { params }) {
  try {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid request ID" },
        { status: 400 },
      );
    }

    const {
      requestsCollection,
      conversationsCollection,
      notificationsCollection,
      usersCollection,
    } = await getRequestCollections();
    const { role, email } = request.user;

    if (role !== "farmer") {
      return NextResponse.json(
        { error: "Only farmers can respond to requests" },
        { status: 403 },
      );
    }

    // Parse the body safely; malformed/empty JSON follows the same 400 response.
    const parsedAction = await parseAction(request);
    if (parsedAction.error) {
      return NextResponse.json(
        { error: parsedAction.error },
        { status: 400 },
      );
    }

    const { action } = parsedAction;
    if (!["approve", "decline"].includes(action)) {
      return NextResponse.json(
        { error: `action must be 'approve' or 'decline', got: ${action}` },
        { status: 400 },
      );
    }

    const msgRequest = await requestsCollection.findOne({
      _id: new ObjectId(id),
    });

    if (!msgRequest) {
      return NextResponse.json(
        { error: "Request not found" },
        { status: 404 },
      );
    }

    // A farmer may only respond to a request addressed to their own email.
    if (msgRequest.farmerEmail !== email) {
      return NextResponse.json(
        { error: "Forbidden — not your request" },
        { status: 403 },
      );
    }

    if (msgRequest.status !== "pending") {
      return NextResponse.json(
        { error: `Request already ${msgRequest.status}` },
        { status: 409 },
      );
    }

    const newStatus = action === "approve" ? "approved" : "declined";
    await requestsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: newStatus, respondedAt: new Date() } },
    );

    let conversation = null;

    if (action === "approve") {
      conversation = await findOrCreateConversation({
        conversationsCollection,
        usersCollection,
        email,
        msgRequest,
        requestId: id,
      });

      // Notify the buyer that the request was accepted.
      await notificationsCollection.insertOne({
        userEmail: msgRequest.buyerEmail,
        type: "REQUEST_APPROVED",
        title: "Message Request Approved",
        message: `${msgRequest.farmerName} accepted your message request`,
        link: `/buyer/messages`,
        isRead: false,
        createdAt: new Date(),
      });
    } else {
      // Notify the buyer that the request was declined.
      await notificationsCollection.insertOne({
        userEmail: msgRequest.buyerEmail,
        type: "REQUEST_DECLINED",
        title: "Message Request Declined",
        message: `${msgRequest.farmerName} declined your message request`,
        link: `/farmers`,
        isRead: false,
        createdAt: new Date(),
      });
    }

    return NextResponse.json({
      success: true,
      action,
      conversationId: conversation?._id?.toString() || null,
    });
  } catch (error) {
    console.error("PATCH requests/[id] error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export const PATCH = withAuth(patchHandler, ["farmer"]);
