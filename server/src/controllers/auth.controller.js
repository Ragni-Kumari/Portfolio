
import { db } from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";

// =====================================
// REGISTER ADMIN (FIRST ADMIN ONLY)
// =====================================

export const registerAdmin = async (req, res) => {
    try {
        const { name, email, password, setupKey } = req.body;

        // Validate fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            typeof setupKey !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password ||
            !setupKey
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check setup key
        if (setupKey !== process.env.ADMIN_SETUP_KEY) {
            return res.status(403).json({
                success: false,
                message: "Invalid setup key"
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        const admins = db.collection("admins");

        // Allow only the first admin registration
        const adminCount = await admins.countDocuments();

        if (adminCount > 0) {
            return res.status(403).json({
                success: false,
                message: "Admin registration is already closed"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Insert admin into MongoDB
        const result = await admins.insertOne({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            createdAt: new Date()
        });

        return res.status(201).json({
            success: true,
            message: "Admin registered successfully",
            adminId: result.insertedId
        });

    } catch (error) {
        console.error("Register Admin Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong during registration"
        });
    }
};


// =====================================
// LOGIN ADMIN
// =====================================

export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find admin
        const admin = await db.collection("admins").findOne({
            email: normalizedEmail
        });

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: admin._id.toString()
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });

    } catch (error) {
        console.error("Login Admin Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong during login"
        });
    }
};


// =====================================
// GET LOGGED-IN ADMIN PROFILE
// =====================================

export const getAdminProfile = async (req, res) => {
    try {
        const admin = await db.collection("admins").findOne(
            {
                _id: req.admin.id
            },
            {
                projection: {
                    password: 0
                }
            }
        );

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Admin profile fetched successfully",
            data: admin
        });

    } catch (error) {
        console.error("Get Admin Profile Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};
