
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const app = express();

app.use(cors());
app.use(express.json());

// DB 생성
const db = new sqlite3.Database("./outbound.db");

db.run(`
CREATE TABLE IF NOT EXISTS outbound (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company TEXT,
  board TEXT,
  sender TEXT,
  courier TEXT,
  tracking TEXT,
  fault TEXT,
  memo TEXT,
  date TEXT
)
`);

// 출고 등록
app.post("/outbound", (req, res) => {
  const { company, board, sender, courier, tracking, fault, memo } = req.body;

  db.run(
    `INSERT INTO outbound (company, board, sender, courier, tracking, fault, memo, date)
     VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now','localtime'))`,
    [company, board, sender, courier, tracking, fault, memo],
    (err) => {
      if (err) {
        console.error(err);
        return res.json({ success: false });
      }
      res.json({ success: true });
    }
  );
});

// 목록 조회
app.get("/outbound", (req, res) => {
  db.all(`SELECT * FROM outbound ORDER BY id DESC`, [], (err, rows) => {
    if (err) {
      console.error(err);
      return res.json([]);
    }
    res.json(rows);
  });
});

// Render 자동 PORT 적용
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
