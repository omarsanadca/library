import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "sanad",
  password: "password",
  database: "node_js",
});

// try {
//   const studentName = "Ali";

//   const [results] = await pool.query(
//     'SELECT * FROM Student WHERE `name` = ?',
//     [studentName]
//   );

//   // const [results] = await pool.query(
//   //   `SELECT * FROM Student WHERE name = '${studentName}'`,
//   // );

//   console.log(results);
// } catch (err) {
//   console.log(err);
// }
