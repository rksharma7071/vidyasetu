import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
    return jwt.sign(
        {
            sub: user._id.toString(),
            role: user.role,
            institutionId: user.institutionId?.toString() || null
        },
        process.env.JWT_SECRET,
        {
            expiresIN: process.env.JWT_EXPIRES_IN || "15m"
        }
    )
}