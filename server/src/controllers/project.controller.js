
import { db } from "../config/db.js";
import { ObjectId } from "mongodb";

// CREATE PROJECT
export const createProject = async (req, res) => {
    try {
        const {
            title,
            description,
            technologies,
            githubLink,
            liveLink,
            image,
            featured
        } = req.body;

        if (!title || !description || !technologies) {
            return res.status(400).json({
                success: false,
                message: "Title, description and technologies are required"
            });
        }

        if (!Array.isArray(technologies)) {
            return res.status(400).json({
                success: false,
                message: "Technologies must be an array"
            });
        }

        const result = await db.collection("projects").insertOne({
            title,
            description,
            technologies,
            githubLink: githubLink || "",
            liveLink: liveLink || "",
            image: image || "",
            featured: featured ?? false,
            createdAt: new Date()
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            projectId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL PROJECTS
export const getProjects = async (req, res) => {
    try {
        const projects = await db.collection("projects")
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE PROJECT
export const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const project = await db.collection("projects").findOne({
            _id: new ObjectId(id)
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE PROJECT
export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "technologies",
            "githubLink",
            "liveLink",
            "image",
            "featured"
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

        if (
            updates.technologies !== undefined &&
            !Array.isArray(updates.technologies)
        ) {
            return res.status(400).json({
                success: false,
                message: "Technologies must be an array"
            });
        }

        const result = await db.collection("projects").updateOne(
            { _id: new ObjectId(id) },
            { $set: updates }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE PROJECT
export const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const result = await db.collection("projects").deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
