
import { db } from "../config/db.js";
import { ObjectId } from "mongodb";

// CREATE EDUCATION
export const createEducation = async (req, res) => {
    try {
        const {
            degree,
            institution,
            field,
            startYear,
            endYear,
            grade,
            description
        } = req.body;

        if (!degree || !institution || !field) {
            return res.status(400).json({
                success: false,
                message: "Degree, institution and field are required"
            });
        }

        const result = await db.collection("education").insertOne({
            degree,
            institution,
            field,
            startYear,
            endYear,
            grade: grade || "",
            description: description || "",
            createdAt: new Date()
        });

        res.status(201).json({
            success: true,
            message: "Education added successfully",
            educationId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL EDUCATION
export const getEducation = async (req, res) => {
    try {
        const education = await db.collection("education")
            .find({})
            .sort({ endYear: -1 })
            .toArray();

        res.status(200).json({
            success: true,
            count: education.length,
            data: education
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE EDUCATION
export const getEducationById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid education ID"
            });
        }

        const education = await db.collection("education").findOne({
            _id: new ObjectId(id)
        });

        if (!education) {
            return res.status(404).json({
                success: false,
                message: "Education record not found"
            });
        }

        res.status(200).json({
            success: true,
            data: education
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE EDUCATION
export const updateEducation = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid education ID"
            });
        }

        const allowedFields = [
            "degree",
            "institution",
            "field",
            "startYear",
            "endYear",
            "grade",
            "description"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one field to update"
            });
        }

        const result = await db.collection("education").updateOne(
            { _id: new ObjectId(id) },
            { $set: updates }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Education record not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Education updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE EDUCATION
export const deleteEducation = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid education ID"
            });
        }

        const result = await db.collection("education").deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Education record not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Education deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
