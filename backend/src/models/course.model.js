import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    program_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Program",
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

courseSchema.index({ college_id: 1, program_id: 1 });

const Course = mongoose.model("Course", courseSchema);
export default Course;
