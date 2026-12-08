import mongoose, { model } from "mongoose";


const userSchema = new mongoose.Schema(
    {
        institutionId: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", default: null },
        firstName: { type: String, required: true, trim: true },
        lastName: { type: String, trim: true },
        email: { type: String, required: true, lowercase: true, unique: true, trim: true },
        password: { type: String, required: true, minlength: 8 },
        role: {
            type: String,
            enum: ["super_admin", "college_admin", "teacher", "student", "parent"],
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "active", "suspended"],
            default: "pending"
        },
        lastLogin: { type: Date, default: null },
    },
    {
        timestamps: true
    }
)

const User = mongoose.model("User", userSchema);
export default User;