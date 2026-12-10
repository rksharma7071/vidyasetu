import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    college_id: {
      type: mongoose.Schema.ObjectId,
      ref: "College",
      required: true,
      unique: true,
    },
    plan_id: {
      type: mongoose.Schema.ObjectId,
      ref: "SubscriptionPlan",
      required: true,
    },
    end_date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

subscriptionSchema.index({ plan_id: 1 });
subscriptionSchema.index({ end_date: 1 });

const Subscription = mongoose.model("Subscription", subscriptionSchema);
export default Subscription;
