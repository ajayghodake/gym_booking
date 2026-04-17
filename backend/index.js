const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/slots", (req, res) => {
    db.all("SELECT * FROM slots", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});


app.post("/book", (req, res) => {
    const { id } = req.body;

    db.get("SELECT booked_count FROM slots WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).json(err);

        if (!row) return res.json({ message: "Slot not found" });

        if (row.booked_count >= 10) {
            return res.json({ message: "Slot Full" });
        }

        db.run(
            "UPDATE slots SET booked_count = booked_count + 1 WHERE id = ?",
            [id],
            function (err) {
                if (err) return res.status(500).json(err);
                res.json({ message: "Booked Successfully" });
            }
        );
    });
});


app.post("/cancel", (req, res) => {
    const { id } = req.body;

    db.get("SELECT booked_count FROM slots WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).json(err);

        if (!row) return res.json({ message: "Slot not found" });

        if (row.booked_count <= 0) {
            return res.json({ message: "Nothing to cancel" });
        }

        db.run(
            "UPDATE slots SET booked_count = booked_count - 1 WHERE id = ?",
            [id],
            function (err) {
                if (err) return res.status(500).json(err);
                res.json({ message: "Cancelled Successfully" });
            }
        );
    });
});

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});