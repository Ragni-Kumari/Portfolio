
import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import createCollections from "./src/config/collections.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        await createCollections();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
