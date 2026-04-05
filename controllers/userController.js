const pool = require("../config/db");

// GET ALL USERS
const getUsers = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (error) {
    console.error("Error getUsers:", error);
    res.status(500).json({ message: "Failed to get users" });
  }
};

// GET USER BY ID
const getUserById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "User not found" });

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error getUserById:", error);
    res.status(500).json({ message: "Failed to get user" });
  }
};

// CREATE USER
const createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    if (!name || !email || !age)
      return res.status(400).json({ message: "All fields required" });

    const result = await pool.query(
      "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [name, email, age]
    );

    res.status(201).json({
      message: "User created",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Error createUser:", error);
    res.status(500).json({ message: "Failed to create user" });
  }
};

// UPDATE USER
const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, age } = req.body;

    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const result = await pool.query(
      "UPDATE users SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *",
      [name, email, age, id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "User not found" });

    res.json({
      message: "User updated",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Error updateUser:", error);
    res.status(500).json({ message: "Failed to update user" });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const result = await pool.query("DELETE FROM users WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "User not found" });

    res.json({ message: "User deleted", user: result.rows[0] });
  } catch (error) {
    console.error("Error deleteUser:", error);
    res.status(500).json({ message: "Failed to delete user" });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};