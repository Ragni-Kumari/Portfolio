import express from "express";
import {
    getEducation,
    getEducationById
} from "../controllers/education.controller.js";

const router = express.Router();

router.get("/", getEducation);
router.get("/:id", getEducationById);

export default router;