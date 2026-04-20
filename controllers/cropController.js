const mongoose = require("mongoose");
const Crop = require("../models/Crop");

// My original helpers
function sendSuccess(res, message, data, status = 200) {
  return res.status(status).json({ message, data });
}

function sendError(res, error, details, status = 400) {
  return res.status(status).json({ error, details });
}

// Create the crop /POST
async function createCrop(req, res) {
  try {
    const cropData = { ...req.body, userId: req.userId };
    const newCrop = await Crop.create(cropData);
    return sendSuccess(res, "Crop created successfully", newCrop, 201);
  } catch (err) {
    return sendError(res, "Create failed", err.message, 400);
  }
}

async function getAllCrops(req, res) {
  try {
    const { cropName, spring, summer, fall, winter } = req.query;
    let query = {};
    if (cropName) query.cropName = { $regex: cropName, $options: "i" };
    
    if (spring) query.spring = (spring === "true");
    if (summer) query.summer = (summer === "true");
    if (fall) query.fall = (fall === "true");
    if (winter) query.winter = (winter === "true");

    const crops = await Crop.find({ ...query, userId: req.userId }).sort({ createdAt: -1 });
    return sendSuccess(res, "Crops retrieved successfully", crops, 200);
  } catch (err) {
    return sendError(res, "Fetch failed", err.message, 500);
  }
}

async function getCropById(req, res) {
  try {
    const crop = await Crop.findOne({ _id: req.params.id, userId: req.userId });
    if (!crop) return sendError(res, "Crop not found", "No crop exists with this ID", 404);
    return sendSuccess(res, "Crop retrieved successfully", crop, 200);
  } catch (err) {
    return sendError(res, "Fetch failed", err.message, 500);
  }
}

async function updateCrop(req, res) {
  try {
    const crop = await Crop.findById(req.params.id);
    if (!crop) return sendError(res, "Crop not found", "No crop exists", 404);
    
    if (crop.userId.toString() !== req.userId) {
      return sendError(res, "Forbidden", "No permission to edit this crop", 403);
    }
    
    const updatedCrop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return sendSuccess(res, "Crop updated successfully", updatedCrop, 200);
  } catch (err) {
    return sendError(res, "Update failed", err.message, 500);
  }
}

async function deleteCrop(req, res) {
  try {
    const crop = await Crop.findById(req.params.id);
    if (!crop) return sendError(res, "Crop not found", "No crop exists", 404);
    
    if (crop.userId.toString() !== req.userId) {
      return sendError(res, "Forbidden", "No permission to delete this crop", 403);
    }
    
    const deletedCrop = await Crop.findByIdAndDelete(req.params.id);
    return sendSuccess(res, "Crop deleted successfully", deletedCrop, 200);
  } catch (err) {
    return sendError(res, "Delete failed", err.message, 500);
  }
}

// -- Export the Bundle --
module.exports = {
  createCrop,
  getAllCrops,
  getCropById,
  updateCrop,
  deleteCrop
};