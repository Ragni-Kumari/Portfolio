
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Download Resume
export const downloadResume = (req, res) => {
    try {
        const resumePath = path.resolve(
            __dirname,
            "../../public/resume/ragni (1).pdf"
        );

        if (!fs.existsSync(resumePath)) {
            return res.status(404).json({
                success: false,
                message: "Resume file not found"
            });
        }

        return res.download(
            resumePath,
            "ragni (1).pdf"
        );

    } catch (error) {
        console.error("Resume Download Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to download resume"
        });
    }
};
