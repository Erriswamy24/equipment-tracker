const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const dbPath = path.join(__dirname, "db.json");

// Helper functions
const readDB = () => {
  const data = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(data);
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// GET all equipment
app.get("/api/equipment", (req, res) => {
  const db = readDB();
  res.json(db.equipment);
});

// ADD equipment
app.post("/api/equipment", (req, res) => {
  const db = readDB();

  const newItem = {
    id: Date.now(),
    name: req.body.name,
    type: req.body.type,
    status: req.body.status,
    lastCleaned: req.body.lastCleaned
  };

  db.equipment.push(newItem);
  writeDB(db);

  res.status(201).json(newItem);
});

// UPDATE equipment
app.put("/api/equipment/:id", (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();

  db.equipment = db.equipment.map(item =>
    item.id === id ? { ...item, ...req.body } : item
  );

  writeDB(db);
  res.json({ message: "Updated successfully" });
});

// DELETE equipment
app.delete("/api/equipment/:id", (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();

  db.equipment = db.equipment.filter(item => item.id !== id);

  writeDB(db);
  res.json({ message: "Deleted successfully" });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
