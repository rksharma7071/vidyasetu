import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    campus_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Campus",
      required: true,
    },
    name: {
      type: String,
      trim: true,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

departmentSchema.index({ college_id: 1, campus_id: 1 });

const Department = mongoose.model("Department", departmentSchema);
export default Department;
