
import express from "express";
import cors from "cors";
import helmet from "helmet";

import profileRoutes from "./routes/profile.routes.js";
import skillRoutes from "./routes/skill.routes.js";
import projectRoutes from "./routes/project.routes.js";
import educationRoutes from "./routes/education.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import authRoutes from "./routes/auth.routes.js";
import certificationRoutes from "./routes/certification.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import notFoundMiddleware from "./middleware/notFound.middleware.js";

const app = express();

app.use(helmet());

app.use(express.json({ limit: "10kb" }));

app.use(cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    optionsSuccessStatus: 204
}));
 
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Ragni Portfolio API is running!"
    });
});

// Profile routes
app.use("/api/profile", profileRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/certifications", certificationRoutes);
app.use("/api/resume", resumeRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);


export default app;