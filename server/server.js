const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Postpartum Guardian API is running 🌸",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Postpartum Guardian server running on port ${PORT}`);
});