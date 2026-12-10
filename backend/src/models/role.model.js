import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    name: { type: String, trim: true, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

roleSchema.index({ college_id: 1, name: 1 }, { unique: true });

const Role = mongoose.model("Role", roleSchema);
export default Role;
