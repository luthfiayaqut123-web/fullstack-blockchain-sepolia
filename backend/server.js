const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/transactions", (req, res) => {
  res.json([
    { from: "0x123", to: "0x456", amount: 0.5 },
    { from: "0x789", to: "0xabc", amount: 1.2 }
  ]);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
