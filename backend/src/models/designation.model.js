import mongoose from "mongoose";

const designationSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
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

designationSchema.index({ college_id: 1 });

const Designation = mongoose.model("Designation", designationSchema);
export default Designation;
