import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/mongodb';
import { COLLECTIONS, getCollection } from '@/lib/db/collections';
import { createSession } from '@/lib/auth/session';
import { USER_ROLES } from '@/lib/constants/roles';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    const { email, password, name, role, image } = await request.json();

    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Email, password, name, and role are required' },
        { status: 400 },
      );
    }

    // Validate the role against the application's configured user roles.
    if (!Object.values(USER_ROLES).includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role' },
        { status: 400 },
      );
    }

    const db = await getDatabase();
    const usersCollection = getCollection(db, COLLECTIONS.USERS);

    // Check whether the email already belongs to an account.
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 },
      );
    }

    // Hash the password before storing the account.
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      email,
      password: hashedPassword,
      name,
      role,
      image: image || null,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await usersCollection.insertOne(newUser);

    // Create a session for the newly registered account.
    const { token } = await createSession(result.insertedId.toString(), {
      email,
      role,
    });

    return NextResponse.json(
      {
        success: true,
        token,
        user: {
          id: result.insertedId.toString(),
          email,
          role,
          name,
          image: image || null,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
