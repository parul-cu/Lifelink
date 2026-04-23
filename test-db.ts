import { connectDB, disconnectDB } from "./server/config/database.js";
import mongoose from "mongoose";
import * as dotenv from "dotenv";

dotenv.config();

async function testConnection() {
  try {
    await connectDB();
    console.log("SUCCESS");
    await disconnectDB();
  } catch (err) {
    console.error("FAIL", err);
  }
}

testConnection();
