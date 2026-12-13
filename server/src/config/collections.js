
import { db } from "./db.js";

const collectionNames = [
    "profiles",
    "skills",
    "projects",
    "education",
    "contacts",
    "admins",
    "certifications"
];

const createCollections = async () => {
    try {
        for (const name of collectionNames) {
            const exists = await db
                .listCollections({ name })
                .hasNext();

            if (!exists) {
                await db.createCollection(name);
                console.log(`${name} collection created`);
            } else {
                console.log(`${name} collection already exists`);
            }
        }
    } catch (error) {
        console.error("Collection creation failed:", error.message);
        throw error;
    }
};

export default createCollections;