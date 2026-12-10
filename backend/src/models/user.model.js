import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

userSchema.index({ college_id: 1, status: 1 });

const User = mongoose.model("User", userSchema);
export default User;
