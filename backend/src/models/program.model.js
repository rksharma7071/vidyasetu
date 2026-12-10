import mongoose from "mongoose";

const programSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    department_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Department",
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

programSchema.index({ college_id: 1, department_id: 1 });

const Program = mongoose.model("Program", programSchema);
export default Program;
