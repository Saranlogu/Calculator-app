const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// API for calculator
app.post("/calculate", (req, res) => {
  const { num1, num2, op } = req.body;

  let result;
  switch (op) {
    case "add": result = num1 + num2; break;
    case "sub": result = num1 - num2; break;
    case "mul": result = num1 * num2; break;
    case "div": result = num2 !== 0 ? num1 / num2 : "Error"; break;
    default: result = "Invalid operation";
  }

  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});