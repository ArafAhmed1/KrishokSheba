/**
 * Database migration script
 * Run with: node scripts/migrate.js
 *
 * This entry point is intended for adding and running project migrations.
 */

import { getDatabase } from '../src/lib/db/mongodb.js';
import { createIndexes } from '../src/lib/db/indexes.js';

async function runMigrations() {
  try {
    console.log('Running database migrations...');

    // Create the application's database indexes.
    await createIndexes();

    // Add additional migrations here as needed.

    console.log('Migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error running migrations:', error);
    process.exit(1);
  }
}

runMigrations();

