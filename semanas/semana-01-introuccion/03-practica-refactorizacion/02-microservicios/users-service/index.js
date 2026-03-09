const express = require("express");

const app = express();
const PORT = 3001;

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Juan" },
    { id: 2, name: "Maria" }
  ]);
});

app.listen(PORT, () => {
  console.log(`Users service running on port ${PORT}`);
});