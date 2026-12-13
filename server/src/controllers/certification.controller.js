
import { db } from "../config/db.js";

// GET ALL CERTIFICATIONS
export const getCertifications = async (req, res) => {
    try {
        const certifications = await db
            .collection("certifications")
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        return res.status(200).json({
            success: true,
            count: certifications.length,
            data: certifications
        });

    } catch (error) {
        console.error("Get Certifications Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch certifications"
        });
    }
};
