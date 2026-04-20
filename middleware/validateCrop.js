function validateCrop(req, res, next) {
  const { 
    skill, cropName, cropType, 
    spring, summer, fall, winter,
    regrowth, growPeriod, regrowthPeriod, sellPrice 
  } = req.body;

  // Strings
  if (!skill || skill.trim() === "") return res.status(400).json({ error: "Skill is required" });
  if (!cropName || cropName.trim() === "") return res.status(400).json({ error: "Crop name is required" });
  if (!cropType || cropType.trim() === "") return res.status(400).json({ error: "Crop type is required" });

  // Boolean checks
  if (spring === undefined) return res.status(400).json({ error: "Spring (true/false) is required" });
  if (summer === undefined) return res.status(400).json({ error: "Summer (true/false) is required" });
  if (fall === undefined) return res.status(400).json({ error: "Fall (true/false) is required" });
  if (winter === undefined) return res.status(400).json({ error: "Winter (true/false) is required" });
  if (regrowth === undefined) return res.status(400).json({ error: "Regrowth (true/false) is required" });

  // Number checks
  if (growPeriod === undefined || growPeriod === null) return res.status(400).json({ error: "Grow period is required" });
  if (regrowthPeriod === undefined || regrowthPeriod === null) return res.status(400).json({ error: "Regrowth period is required" });
  if (sellPrice === undefined || sellPrice === null) return res.status(400).json({ error: "Sell price is required" });

  next();
}

module.exports = validateCrop;