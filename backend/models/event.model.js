import mongoose from "mongoose";

const Event = new mongoose.Schema(
  {
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    ticketTypes: [
      {
        name: { type: String, required: true },
        type: { type: String, enum: ["free", "paid"], required: true },
        price: { type: Number, default: 0 },
        quantity: { type: Number, required: true },
        range: {
          start: { type: Number },
          end: { type: Number },
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Event", Event);
