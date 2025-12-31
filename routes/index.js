const express = require("express");
const router = express.Router();
const db = require("../config/database");

// Halaman Utama - List Menfess
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM menfess ORDER BY created_at DESC"
    );
    res.render("index", { messages: rows });
  } catch (err) {
    console.error(err);
    res.render("index", { messages: [], error: "Database connection failed!" });
  }
});

// Halaman Create Menfess
router.get("/create", (req, res) => {
  res.render("create");
});

// Handle Form Submission
router.post("/send", async (req, res) => {
  const { sender, content, color } = req.body;
  if (!sender || !content) return res.redirect("/create");

  try {
    await db.query(
      "INSERT INTO menfess (sender, content, color) VALUES (?, ?, ?)",
      [sender, content, color]
    );
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.redirect("/create");
  }
});

// TODO: Tambahkan Route LIKE di sini
// Route untuk Like
router.post('/like/:id', (req, res) => {
    const query = "UPDATE menfess SET likes = likes + 1 WHERE id = ?";
    db.query(query, [req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/'); // Kembali ke halaman utama [cite: 199]
    });
});

// Route untuk Dislike
router.post('/dislike/:id', (req, res) => {
    const query = "UPDATE menfess SET dislikes = dislikes + 1 WHERE id = ?";
    db.query(query, [req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/'); // Kembali ke halaman utama [cite: 199]
    });
});
// Clue: router.post('/like/:id', async (req, res) => { ... })

// TODO: Tambahkan Route DISLIKE di sini
// Clue: Mirip like, tapi yang ditambah kolom dislikes

module.exports = router;
