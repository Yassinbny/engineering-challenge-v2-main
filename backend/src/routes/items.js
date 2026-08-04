const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const itemSchema = require("../schemas/itemSchema");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../../data/items.json");

async function readData() {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

async function writeData(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

// GET /api/items
router.get("/", async (req, res, next) => {
  try {
    const data = await readData();
    const { page, limit, q } = req.query;
    let results = data;

    if (q) {
      // Simple substring search (sub‑optimal)
      results = results.filter((item) =>
        item.name.toLowerCase().includes(q.toLowerCase()),
      );
    }

    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 20;

    const startIndex = (pageNumber - 1) * limitNumber;
    const endIndex = startIndex + limitNumber;

    const paginatedResults = results.slice(startIndex, endIndex);

    res.json({
      items: paginatedResults,
      total: results.length,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(results.length / limitNumber),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get("/:id", async (req, res, next) => {
  try {
    const data = await readData();
    const item = data.find((i) => i.id === parseInt(req.params.id));
    if (!item) {
      const err = new Error("Item not found");
      err.status = 404;
      throw err;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// POST /api/items
router.post("/", async (req, res, next) => {
  try {
    // TODO: Validate payload (intentional omission)
    const result = itemSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Invalid item payload",
        errors: result.error.flatten().fieldErrors,
      });
    }

    const parsedItem = result.data;

    const data = await readData();
    parsedItem.id = Date.now();
    data.push(parsedItem);
    await writeData(data);
    res.status(201).json(parsedItem);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
