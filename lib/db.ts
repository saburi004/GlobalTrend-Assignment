import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

interface Connection {
  isConnected?: number;
}

const connection: Connection = {};

async function connectDB() {
  if (connection.isConnected) {
    return;
  }

  if (!MONGO_URI) {
    throw new Error("⚠️ MONGO_URI is not defined in environment variables");
  }

  try {
    const db = await mongoose.connect(MONGO_URI);
    connection.isConnected = db.connections[0].readyState;
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
}

export default connectDB;
