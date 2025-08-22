const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const bodyParser = require("body-parser");
const cors = require("cors");
const pool = require("./db");
const fs = require("fs");
const path = require("path");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(bodyParser.json());

try {
  const sql = fs.readFileSync(path.join(__dirname, "models.sql"), "utf8");

  pool.getConnection()
    .then(async (conn) => {
      try {
        const stmts = sql
          .split(/;\n/)
          .map((s) => s.trim())
          .filter(Boolean);
        for (const s of stmts) {
          await conn.query(s);
        }
        console.log("Database schema check complete.");
      } catch (err) {
        console.error("Error running SQL init:", err.message);
      } finally {
        conn.release();
      }
    })
    .catch((err) => console.error("DB Connect Err", err.message));
} catch (err) {
  console.warn("No models.sql or cannot read it");
}

app.use("/api/auth", require("./routes/auth"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/stores", require("./routes/stores"));
app.use("/api/storeowner", require("./routes/storeowner"));

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW() AS time");
    res.json({ status: "DB Connected", time: rows[0].time });
  } catch (err) {
    res.status(500).json({ status: "DB Error", error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend started on http://localhost:${PORT}`);
});
