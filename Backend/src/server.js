const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());

// DB file path
const DB_FILE = path.join(__dirname, "db.json");


function initDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ equipment: [] }, null, 2));
  }
}


function readData() {
  initDB();
  const raw = fs.readFileSync(DB_FILE, "utf8");
  return JSON.parse(raw);
}


function writeData(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}


app.get("/api/equipment", (req, res) => {
  try {
    const data = readData();
    res.json(data.equipment);
  } catch (err) {
    res.status(500).json({ message: "Failed to read data" });
  }
});

// ADD equipment
app.post("/api/equipment", (req, res) => {
  try {
    const data = readData();

    const newItem = {
      id: Date.now(),
      name: req.body.name,
      type: req.body.type,
      status: req.body.status,
      lastCleaned: req.body.lastCleaned
    };

    data.equipment.push(newItem);
    writeData(data);

    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ message: "Failed to add equipment" });
  }
});

// UPDATE equipment
app.put("/api/equipment/:id", (req, res) => {
  try {
    const data = readData();
    const id = Number(req.params.id);

    data.equipment = data.equipment.map(item =>
      item.id === id ? { ...item, ...req.body } : item
    );

    writeData(data);
    res.json({ message: "Equipment updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update equipment" });
  }
});

// DELETE equipment
app.delete("/api/equipment/:id", (req, res) => {
  try {
    const data = readData();
    const id = Number(req.params.id);

    data.equipment = data.equipment.filter(item => item.id !== id);
    writeData(data);

    res.json({ message: "Equipment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete equipment" });
  }
});


app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
