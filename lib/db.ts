import mongoose from 'mongoose';

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI is required to connect to the database.');
    const opts = {
      bufferCommands: false,
      // Connection pool: keep connections warm for faster subsequent queries
      maxPoolSize: 10,
      // Reduce initial connection timeout
      serverSelectionTimeoutMS: 5000,
      // Heartbeat interval for connection health checks
      heartbeatFrequencyMS: 10000,
    };

    cached.promise = mongoose.connect(uri, opts);
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
