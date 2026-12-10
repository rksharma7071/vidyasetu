import mongoose from "mongoose";

const campuseSchema = new mongoose.Schema(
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

campuseSchema.index({ college_id: 1 });

const Campus = mongoose.model("Campus", campuseSchema);
export default Campus;
