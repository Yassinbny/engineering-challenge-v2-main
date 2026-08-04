const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const { mean } = require("../utils/stats");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../../data/items.json");

let statsCache = null;
let statsCacheMtime = null;

function calculateStats(items) {
  return {
    total: items.length,
    averagePrice: mean(items.map((item) => item.price)),
  };
}

async function getStats() {
  const fileStats = await fs.stat(DATA_PATH);

  if (statsCache && statsCacheMtime === fileStats.mtimeMs) {
    return statsCache;
  }

  const raw = await fs.readFile(DATA_PATH, "utf-8");
  const items = JSON.parse(raw);

  statsCache = calculateStats(items);
  statsCacheMtime = fileStats.mtimeMs;

  return statsCache;
}

// GET /api/stats
router.get("/", async (req, res, next) => {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
