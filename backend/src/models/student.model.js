import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    program_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Program",
      required: true,
    },
    batch_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Batch",
      required: true,
    },
    enrollment_number: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

studentSchema.index({ college_id: 1, program_id: 1, batch_id: 1 });
studentSchema.index({ user_id: 1 });
studentSchema.index(
  { college_id: 1, enrollment_number: 1 },
  {
    unique: true,
    partialFilterExpression: {
      enrollment_number: { $type: "string" },
    },
  },
);

const Student = mongoose.model("Student", studentSchema);
export default Student;
