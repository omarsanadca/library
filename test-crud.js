import { pool } from "./db.js";

// addStudent("Adel", 40, 12345);

async function addStudent(name, age, salary) {
  try {
    const [results] = await pool.query(
      "INSERT INTO Student (name, age, salary) VALUES (?, ?, ?)",
      [name, age, salary],
    );

    console.log(results);
  } catch (err) {
    console.log(`Error❗: ${err.message}`);
  }
}

// getAllStudents();

async function getAllStudents() {
  try {
    const [results] = await pool.query("SELECT * FROM Student WHERE age < 30;");
    console.log(results);
  } catch (err) {
    console.log(`Error❗: ${err.message}`);
  }
}

// updateStudentSalary(8, 98755)

async function updateStudentSalary(id, newSalary) {
  try {
    const [results] = await pool.query(
      "UPDATE Student SET salary = ? WHERE id = ?",
      [newSalary, id],
    );

    console.log(results);
  } catch (err) {
    console.log(`Error❗: ${err.message}`);
  }
}
deleteStudent(8);
async function deleteStudent(id) {
  const [results] = await pool.query("DELETE FROM Student");
  console.log(results);
}
