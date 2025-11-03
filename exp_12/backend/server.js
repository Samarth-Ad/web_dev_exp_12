const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const users = [
  { id: 1, name: "Alice", email: "alice@gmail.com" },
  { id: 2, name: "Bob", email: "bob@gmail.com" },
  { id: 3, name: "Charlie", email: "charlie@gmail.com" }
];

// Simple route
app.get("/", (req, res) => {
  res.send("Welcome to the Express API!");
});

// API endpoint
app.get("/api/users", (req, res) => {
  res.json(users);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});