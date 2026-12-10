import mongoose from "mongoose";

const userRoleSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    role_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Role",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

userRoleSchema.index({ user_id: 1, role_id: 1 }, { unique: true });
userRoleSchema.index({ role_id: 1 });

const UserRole = mongoose.model("UserRole", userRoleSchema);
export default UserRole;
