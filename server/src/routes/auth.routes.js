
import express from "express";

import {
    registerAdmin,
    loginAdmin,
    getAdminProfile
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// First-time admin registration
router.post("/register", registerAdmin);

// Admin login
router.post("/login", loginAdmin);

// Get logged-in admin
router.get("/me", protect, getAdminProfile);

export default router;
