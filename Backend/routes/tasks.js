const express = require("express");
const pool = require("../config/db");
const auth = require("../middleware/auth");
const router = express.Router();

// Get tasks (with optional search)
router.get("/", auth, async (req, res) => {
  const q = `%${req.query.q || ""}%`;
  try {
    const [rows] = await pool.query(
      "SELECT * FROM tasks WHERE user_id = ? AND title LIKE ? ORDER BY created_at DESC",
      [req.user.id, q]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add task
router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)",
      [req.user.id, title, description]
    );
    const [task] = await pool.query("SELECT * FROM tasks WHERE id = ?", [result.insertId]);
    res.json(task[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update task
router.put("/:id", auth, async (req, res) => {
  const { status } = req.body;
  try {
    await pool.query("UPDATE tasks SET status = ? WHERE id = ? AND user_id = ?", [
      status, req.params.id, req.user.id
    ]);
    const [task] = await pool.query("SELECT * FROM tasks WHERE id = ?", [req.params.id]);
    res.json(task[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete task
router.delete("/:id", auth, async (req, res) => {
  try {
    await pool.query("DELETE FROM tasks WHERE id = ? AND user_id = ?", [
      req.params.id, req.user.id
    ]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
