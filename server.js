const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

// ✅ Connection Pool (Best Practice)
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "student_db",
  connectionLimit: 10
});


// ================= INSERT =================
app.post("/students", (req, res) => {
  const { name, email, age } = req.body;

  const sql =
    "INSERT INTO students (name, email, age) VALUES (?, ?, ?)";

  db.query(sql, [name, email, age], (err, result) => {
    if (err) {
      console.log("Insert Error:", err);
      return res.status(500).send(err.message);
    }

    console.log("Inserted:", result);
    res.send("Student added!");
  });
});


// ================= GET ALL =================
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


// ================= GET BY ID =================
app.get("/students/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM students WHERE id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.length === 0)
        return res.status(404).send("Student not found");

      res.json(result[0]);
    }
  );
});


// ================= UPDATE =================
app.put("/students/:id", (req, res) => {
  const id = req.params.id;
  const { name, email, age } = req.body;

  const sql =
    "UPDATE students SET name=?, email=?, age=? WHERE id=?";

  db.query(sql, [name, email, age, id], (err, result) => {
    if (err) {
      console.log("Update Error:", err);
      return res.status(500).send(err.message);
    }

    if (result.affectedRows === 0)
      return res.status(404).send("Student not found");

    console.log("Updated:", result);
    res.send("Student updated!");
  });
});


// ================= DELETE =================
app.delete("/students/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM students WHERE id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.affectedRows === 0)
        return res.status(404).send("Student not found");

      console.log("Deleted:", result);
      res.send("Student deleted!");
    }
  );
});

app.listen(3000, () =>
  console.log("Server running on port 3000")
);
