
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI);

let db;

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await client.connect();

        db = client.db("ragni_portfolio");

        console.log("MongoDB Connected Successfully!");

        return db;

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        throw error;
    }
};

export { db };
export default connectDB;
