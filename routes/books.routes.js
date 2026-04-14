import express from "express";
import { nanoid } from "nanoid";

import { addData, readData, writeRecords } from "../utils/file-handling.js";
import fixBody from "../utils/fix-body.js";

const router = express.Router();

const acceptedProperties = ["title", "authorId", "year", "isBorrowed"];

router.get("/", async (req, res, next) => {
  try {
    const books = await readData("books");

    const { booksStatus } = req.query;

    if (booksStatus) {
      if (booksStatus === "borrowed") {
        const borrowedBooks = books.filter((b) => b.isBorrowed);
        res.status(200).json({ message: "Get borrowed books", borrowedBooks });
        return;
      } else {
        const notBorrowedBooks = books.filter((b) => !b.isBorrowed);
        res
          .status(200)
          .json({ message: "Get not borrowed books", notBorrowedBooks });
        return;
      }
    }

    res.status(200).json({ message: "Get all books", books });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const books = await readData("books");

    const bookIdx = books.findIndex((book) => book.id === id);

    if (bookIdx === -1) {
      return res.status(404).json({ message: "Book Not Found!" });
    }

    res.json({ message: "Get book by id!", book: books[bookIdx] });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

// DRY -> don't repeat yourself

router.post("", async (req, res, next) => {
  try {
    const bookData = req.body;

    fixBody(bookData, acceptedProperties);

    const newBook = { id: nanoid(), ...bookData };

    addData("books", newBook);

    res.json({ message: "Added Book Successfully!" });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

// DON'T TRUST THE USER (STUPED, HACKER)

router.patch("/:id", async (req, res, next) => {
  try {
    const bookData = req.body;

    fixBody(bookData, acceptedProperties);

    const { id } = req.params;

    const books = await readData("books");

    const bookIdx = books.findIndex((book) => book.id === id);

    if (bookIdx === -1) {
      return res.status(404).json({ message: "Book Not Found!" });
    }

    books[bookIdx] = { ...books[bookIdx], ...bookData };

    writeRecords("books", books);

    res.json({ message: "updated book!", book: books[bookIdx] });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const books = await readData("books");

    const bookIdx = books.findIndex((book) => book.id === id);

    if (bookIdx === -1) {
      return res.status(404).json({ message: "Book Not Found!" });
    }

    books.splice(bookIdx, 1);

    writeRecords("books", books);

    res.json({ message: "Book deleted!" });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

export default router;
