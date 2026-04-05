const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "users_db",
  password: "Apal4hkmun11",
  port: 5433,
});

// TEST CONNECTION
pool.connect((err) => {
  if (err) {
    console.error("Database connection error:", err);
  } else {
    console.log("Database connected");
  }
});

module.exports = pool;