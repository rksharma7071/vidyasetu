import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
  {
    module: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    action: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

permissionSchema.index({ module: 1, action: 1 }, { unique: true });

const Permission = mongoose.model("Permission", permissionSchema);
export default Permission;
