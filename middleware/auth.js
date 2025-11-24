import { verifyToken } from "../utills/token.js";

export const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if (!token)
        return res.status(401)
    .json({ success: false, message: "Access denied.no token provided"});

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(403)
        .jason({ success: false, message: "invalid or expired token"});

    }
};