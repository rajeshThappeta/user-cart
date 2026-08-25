import { Schema, model, Types } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    cart: {
      type:[Types.ObjectId],
      ref:'product',//name of product model
      default:[]
    },
  },
  {
    timestamps: true,
    versionKey: false,
    strict: "throw",
  },
);

export const UserModel = model("user", userSchema);

