const express = require("express");
const cors = require("cors");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

// API: Upload CSV
app.post("/upload", upload.single("file"), (req, res) => {
  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      results.push({
        transaction_id: data.transaction_id,
        sender_id: data.sender_id,
        receiver_id: data.receiver_id,
        amount: Number(data.amount),
        timestamp: data.timestamp,
      });
    })
    .on("end", () => {
      // 🔥 Convert to Graph
      const nodesSet = new Set();
      const edges = [];

      results.forEach((txn) => {
        nodesSet.add(txn.sender_id);
        nodesSet.add(txn.receiver_id);

        edges.push({
          from: txn.sender_id,
          to: txn.receiver_id,
        });
      });

      const nodes = Array.from(nodesSet).map((id) => ({ id }));

      res.json({
        raw: results,
        nodes,
        edges,
      });
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));