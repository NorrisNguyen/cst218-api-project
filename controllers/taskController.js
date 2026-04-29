const Task = require("../models/Task");

async function getAllItems(req, res) {
  try {
    const { keyword } = req.query; // 
    
    let query = { userId: req.userId };

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },    
        { description: { $regex: keyword, $options: "i" } }
      ];
    }

    const items = await Task.find(query);

    return res.status(200).json({
      message: keyword ? `Search results for "${keyword}"` : "Tasks retrieved",
      data: items
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error retrieving tasks" });
  }
}

async function createItem(req, res) {
  try {
    if (!req.body.title || req.body.title.trim() === "") {
      return res.status(400).json({ error: "title is required" });
    }

    const created = await Task.create({
      ...req.body,
      userId: req.userId
    });

    return res.status(201).json({
      message: "Task created",
      data: created
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error creating task" });
  }
}

// PUT UPDATE
async function updateItem(req, res) {
  try {
    const updated = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({
      message: "Task updated",
      data: updated
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error updating task" });
  }
}

// DELETE
async function deleteItem(req, res) {
  try {
    const deleted = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({
      message: "Task deleted"
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error deleting task" });
  }
}

module.exports = {
  getAllItems,
  createItem,
  updateItem,
  deleteItem
};
