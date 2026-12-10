import mongoose from "mongoose";

const academicYearSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    is_current: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

academicYearSchema.index({ college_id: 1, is_current: 1 });

const AcademicYear = mongoose.model("AcademicYear", academicYearSchema);
export default AcademicYear;
