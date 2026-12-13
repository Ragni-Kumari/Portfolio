import express from "express";
import {
    getProfile
} from "../controllers/profile.controller.js";

const router = express.Router();

// Public route
router.get("/", getProfile);

export default router;