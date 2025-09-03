import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer = null;
let resolvedMongoUri = null;

export async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return;
  let mongoUri = process.env.MONGODB_URI;
  try {
    if (!mongoUri) {
      memoryServer = await MongoMemoryServer.create();
      mongoUri = memoryServer.getUri();
      // eslint-disable-next-line no-console
      console.log('Using in-memory MongoDB instance');
    }
    await mongoose.connect(mongoUri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 8000,
    });
    resolvedMongoUri = mongoUri;
    // eslint-disable-next-line no-console
    console.log('Connected to MongoDB');
  } catch (error) {
    // Attempt fallback to in-memory if initial connect fails
    if (!memoryServer) {
      // eslint-disable-next-line no-console
      console.warn('Primary MongoDB connect failed, falling back to in-memory:', error.message);
      memoryServer = await MongoMemoryServer.create();
      const memUri = memoryServer.getUri();
      await mongoose.connect(memUri, { autoIndex: true, serverSelectionTimeoutMS: 8000 });
      resolvedMongoUri = memUri;
      // eslint-disable-next-line no-console
      console.log('Connected to in-memory MongoDB');
    } else {
      // eslint-disable-next-line no-console
      console.error('MongoDB connection error:', error.message);
      process.exit(1);
    }
  }
}

export function getMongoUri() {
  return resolvedMongoUri || process.env.MONGODB_URI || '';
}

