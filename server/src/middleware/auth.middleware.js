
import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";

export const protect = async (req, res, next) => {
    try {
        // Get authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Please login first."
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is missing"
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Validate admin ID
        if (!ObjectId.isValid(decoded.id)) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token"
            });
        }

        // Attach admin ID to request
        req.admin = {
            id: new ObjectId(decoded.id)
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};
