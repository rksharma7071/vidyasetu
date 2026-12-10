import mongoose from "mongoose";

const semesterSchema = new mongoose.Schema(
  {
    academic_year_id: {
      type: mongoose.Schema.ObjectId,
      ref: "AcademicYear",
      required: true,
    },
    program_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Program",
      required: true,
    },
    semester_number: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

semesterSchema.index({
  academic_year_id: 1,
  program_id: 1,
  semester_number: 1,
});

const Semester = mongoose.model("Semester", semesterSchema);
export default Semester;
