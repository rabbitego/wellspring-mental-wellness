import Resource from '../models/Resource.js';
import { connectDB } from '../config/db.js';
import { SEED_RESOURCES } from './seedData.js';
import mongoose from 'mongoose';

export async function ensureResourcesSeeded() {
  try {
    const count = await Resource.countDocuments();
    if (count === 0) {
      await Resource.insertMany(SEED_RESOURCES);
      console.log(`[Seed] Inserted ${SEED_RESOURCES.length} wellness resources.`);
    }
  } catch (err) {
    console.error('[Seed] Failed to seed resources:', err.message);
  }
}

async function runCliSeed() {
  const connected = await connectDB();
  if (!connected) {
    process.exit(1);
  }
  for (const item of SEED_RESOURCES) {
    await Resource.findOneAndUpdate({ slug: item.slug }, item, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`[Seed] Synced ${SEED_RESOURCES.length} wellness resources.`);
  await mongoose.disconnect();
  process.exit(0);
}

// Run only when invoked directly via `npm run seed`
const isDirectRun = process.argv[1]?.includes('seedResources');
if (isDirectRun) {
  runCliSeed();
}
