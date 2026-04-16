const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./gym.db", (err) => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("Connected to DB");
    }
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS slots (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            time TEXT,
            booked_count INTEGER
        )
    `);

    const slots = ["6AM-7AM", "7AM-8AM", "8AM-9AM"];

    slots.forEach((time) => {
        db.run(
            `INSERT INTO slots (time, booked_count)
             SELECT ?, 0
             WHERE NOT EXISTS (SELECT 1 FROM slots WHERE time = ?)`,
            [time, time]
        );
    });
});

module.exports = db;