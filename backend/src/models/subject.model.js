import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    course_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Course",
      required: true,
    },
    faculty: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

subjectSchema.index({ college_id: 1, course_id: 1 });
subjectSchema.index({ faculty: 1 });

const Subject = mongoose.model("Subject", subjectSchema);
export default Subject;
