import { generateAccessToken } from "../config/token.util.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
    path: "/",
};

export const login = async (req, res, next) => {
    try {
        const { email, password, institutionId } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required." })
        }
        const normalizedEmail = email.trim().toLowerCase();

        const user = institutionId
            ? await User.findOne({ email: normalizedEmail, institutionId }).select("+password")
            : await User.findOne({ email: normalizedEmail, role: "super_admin" }).select("+password")

        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid email or password." });
        }

        if (user.status !== "active") {
            return res.status(403).json({ success: false, message: "Your account is not active." });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: "Invalid email or password." });
        }
        user.lastLogin = new Date();
        await user.save();

        const token = generateAccessToken(user);
        res.cookie("accessToken", token, cookieOptions);

        return res.status(200).json({
            success: true, message: "Login Successful.", user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.lastName,
                email: user.email,
                role: user.role,
                institutionId: user.institutionId
            }
        })
    } catch (error) {
        next(error);
    }
}

export const logout = (req, res) => {
    res.clearCookie("accessToken", {
        ...cookieOptions,
        maxAge: undefined
    })

    return res.status(200).json({ success: true, message: "Logout successful." })
}

export const getMe = async (req, res) => {
    return res.status(200).json({ success: true, user: req.user })
}