const mongoose = require("mongoose");

const perfumeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    brand: {
      type: String,
      default: "Veloura",
      trim: true
    },
    vibe: {
      type: String,
      default: "Soft launch energy",
      trim: true
    },
    notes: {
      type: String,
      required: true,
      trim: true
    },
    imageUrl: {
      type: String,
      default: "/images/custom-drop.svg",
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Perfume", perfumeSchema);
