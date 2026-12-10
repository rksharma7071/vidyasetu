import mongoose from "mongoose";

const rolePermissionSchema = new mongoose.Schema(
  {
    role_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Role",
      required: true,
    },
    permission_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Permission",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    autoIndex: false,
  },
);

rolePermissionSchema.index({ role_id: 1, permission_id: 1 }, { unique: true });
rolePermissionSchema.index({ permission_id: 1 });

const RolePermission = mongoose.model("RolePermission", rolePermissionSchema);
export default RolePermission;
