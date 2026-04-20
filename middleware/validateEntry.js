function validateEntry(req, res, next) {
  const { title, description } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }

  if (!description || description.trim() === "") {
    return res.status(400).json({ error: "description is required" });
  }

  next();
}

module.exports = validateEntry;
