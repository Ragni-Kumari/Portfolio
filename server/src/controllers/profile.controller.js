
import { db } from "../config/db.js";

// Insert profile
export const createProfile = async (req, res) => {
    try {
        const profileData = {
            name: "Ragni Kumari",
            role: "Full Stack Developer",
            email: "ragni2005kumari2021@gmail.com",
            github: "https://github.com/Ragni-Kumari",
            linkedin: "https://www.linkedin.com/in/ragni-kumari-r28/",
            createdAt: new Date()
        };

        const result = await db
            .collection("profiles")
            .insertOne(profileData);

        res.status(201).json({
            success: true,
            message: "Profile created successfully",
            data: {
                id: result.insertedId,
                ...profileData
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get profile
export const getProfile = async (req, res) => {
    try {
        const profile = await db
            .collection("profiles")
            .findOne({});

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        res.status(200).json({
            success: true,
            data: profile
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};