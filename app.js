import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res, next) => {
  res.json({ message: "Server is OK!!!!!" });
});

// app.get("/blabla", (req, res) => {
//   res.json({ message: "BLA BLA" });
// });

/*
  100 -> 599

  2XX -> Successful
  3XX
  4XX -> Error because of the (the client)
  5XX -> Server Error
*/

import booksRoutes from "./routes/books.routes.js";
import authorsRoutes from "./routes/authors.routes.js";
import borrowsRoutes from "./routes/borrows.routes.js";

app.use("/books", booksRoutes);
app.use("/authors", authorsRoutes);
app.use("/borrows", borrowsRoutes);

const PORT = 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.log(`There is an error!!!! ${err.message}`);
    return;
  }

  console.log(`Server running on http://localhost:${PORT}`);
});
