const mongoose = require("mongoose");

// Schema
const CropSchema = new mongoose.Schema(
  {
    skill: { type: String},
    cropName: { type: String, required: true},
    cropType: { type: String},
    spring: {type: Boolean},
    summer: {type: Boolean},
    fall: {type: Boolean},
    winter: {type: Boolean},
    regrowth: {type: Boolean},
    growPeriod: {type: Number},
    regrowthPeriod: {type: Number},
    sellPrice: {type: Number},
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true}
  },
  { timestamps: true }
);

module.exports = mongoose.model("Crop", CropSchema);