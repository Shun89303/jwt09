import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

export const client = new MongoClient(process.env.MONGO_SECURITYDB_URI);

export async function connectDB() {
    await client.connect();
    console.log('DB connected');
}