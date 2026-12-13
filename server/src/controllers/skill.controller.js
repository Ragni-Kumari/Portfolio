
import { db } from "../config/db.js";
import { ObjectId } from "mongodb";

// CREATE SKILL
export const createSkill = async (req, res) => {
    try {
        const { name, category, level, experience } = req.body;

        if (!name || !category || !level) {
            return res.status(400).json({
                success: false,
                message: "Name, category and level are required"
            });
        }

        const result = await db.collection("skills").insertOne({
            name,
            category,
            level,
            experience: experience || "Beginner",
            createdAt: new Date()
        });

        res.status(201).json({
            success: true,
            message: "Skill added successfully",
            skillId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL SKILLS
export const getSkills = async (req, res) => {
    try {
        const skills = await db.collection("skills")
            .find({})
            .toArray();

        res.status(200).json({
            success: true,
            count: skills.length,
            data: skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
 
// UPDATE SKILL
export const updateSkill = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill ID"
            });
        }

        const { name, category, level, experience } = req.body;

        const result = await db.collection("skills").updateOne(
            { _id: new ObjectId(id) },
            {
                $set: { name, category, level, experience }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skill updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE SKILL
export const deleteSkill = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill ID"
            });
        }

        const result = await db.collection("skills").deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skill deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
