import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, getCollection } from "@/lib/db/collections";
import { verifyToken } from "@/lib/auth/jwt";
import { ObjectId } from "mongodb";

function unauthenticatedResponse() {
  // Missing, invalid, or expired credentials are reported as no signed-in user.
  return NextResponse.json({ user: null }, { status: 200 });
}

export async function GET(request) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return unauthenticatedResponse();
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = verifyToken(token);
    } catch {
      return unauthenticatedResponse();
    }

    if (!decoded?.userId) {
      return unauthenticatedResponse();
    }

    const db = await getDatabase();
    const usersCollection = getCollection(db, COLLECTIONS.USERS);
    const user = await usersCollection.findOne({
      _id: new ObjectId(decoded.userId),
    });

    if (!user) {
      return unauthenticatedResponse();
    }

    return NextResponse.json(
      {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          image: user.image || null,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Auth me error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
