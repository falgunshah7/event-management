import mongoose from "mongoose";

const User = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["organizer", "attendee"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", User);
