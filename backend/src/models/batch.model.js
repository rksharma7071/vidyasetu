import mongoose from "mongoose";

const batchSchema = new mongoose.Schema(
  {
    program_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Program",
      required: true,
    },
    start_year: {
      type: Number,
      required: true,
      min: 1900,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

batchSchema.index({ program_id: 1, start_year: 1 }, { unique: true });

const Batch = mongoose.model("Batch", batchSchema);
export default Batch;
