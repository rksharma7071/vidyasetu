import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const authenticate = async (req, res, next) => {
    try {
        const token = req.cookies?.accessToken;
        if (!token) {
            return res.status(401).json({ status: false, message: "Authentication required" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.sub);

        if (!user || user.status !== "active") {
            return res.status(401).json({ success: false, message: "Invalid or inactive user." });
        }
        req.user = {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
            institutionId: user.institutionId
        }
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid or expired authenticaiton token." })
    }
}


export const authorized = (...role) => {
    return (req, res, next) => {
        if (!role.includes(req.user.role)) {
            return res.status(403).json({ status: false, message: "You do not have permission to access this resources." })
        }
        next();
    }
}