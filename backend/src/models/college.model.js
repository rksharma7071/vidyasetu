import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      trim: true,
      required: true,
      unique: true,
    },
    code: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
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

collegeSchema.index({ status: 1 });

const College = mongoose.model("College", collegeSchema);
export default College;
