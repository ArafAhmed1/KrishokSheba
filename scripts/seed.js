/**
 * Database seeding script
 * Run with: node scripts/seed.js
 *
 * Update the placeholder collections below with project seed records as needed.
 */

import { getDatabase } from '../src/lib/db/mongodb.js';
import { COLLECTIONS, getCollection } from '../src/lib/db/collections.js';

async function seedDatabase() {
  try {
    const db = await getDatabase();

    console.log('Starting database seed...');

    // Example: Seed users
    const usersCollection = getCollection(db, COLLECTIONS.USERS);
    // Add user seed records here.

    // Example: Seed crops
    const cropsCollection = getCollection(db, COLLECTIONS.CROPS);
    // Add crop seed records here.

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

