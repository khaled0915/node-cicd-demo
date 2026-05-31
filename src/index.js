const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || "development";

// In-memory store (intentionally simple)
const items = [];

app.get("/health", (req, res) => {
  res.json({ status: "ok", env: ENV, uptime: process.uptime() });
});

app.get("/api/items", (req, res) => {
  res.json({ count: items.length, items });
});

app.post("/api/items", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const item = { id: Date.now(), name };
  items.push(item);
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log(`[${ENV}] Server running on port ${PORT}`);
});