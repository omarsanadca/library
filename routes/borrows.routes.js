import express from "express";
import { nanoid } from "nanoid";

import { addData, readData, writeRecords } from "../utils/file-handling.js";
import fixBody from "../utils/fix-body.js";

const router = express.Router();

const acceptedProperties = ["title", "authorId", "year", "isBorrowed"];

router.get("/", async (req, res, next) => {
  try {
    const borrows = await readData("borrows");
    res.status(200).json({ message: "Get all borrows", borrows });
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
    const borrows = await readData("borrows");
    const borrowIdx = borrows.findIndex((b) => b.id === id);
    if (borrowIdx === -1) {
      return res.status(404).json({ message: "Borrow Not Found!" });
    }
    res.json({ message: "Get borrow by id!", borrow: borrows[borrowIdx] });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

// borrow a book
router.post("", async (req, res, next) => {
  try {
    const { userName, bookId } = req.body;

    const allBooks = await readData("books");

    const bookIndex = allBooks.findIndex((b) => b.id === bookId);

    if (bookIndex === -1) {
      res.status(404).json({ message: "book not found!" });
      return;
    }

    if (allBooks[bookIndex].isBorrowed) {
      res
        .status(400)
        .json({ message: "book is already borrowed, try again later!" });
      return;
    }

    allBooks[bookIndex].isBorrowed = true;
    writeRecords("books", allBooks);

    const now = new Date();
    const borrowedAt = now.toISOString();

    const newBorrow = {
      id: nanoid(),
      bookId,
      userName,
      borrowedAt,
    };

    await addData("borrows", newBorrow);

    res.json({
      message: `${userName} borrowed the book with id: ${bookId} successfully!`,
    });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

// return a book
router.patch("/:id/return", async (req, res, next) => {
  try {
    const { id } = req.params;
    const allBorrows = await readData("borrows");

    const borrowIdx = allBorrows.findIndex((b) => b.id === id);

    if (borrowIdx === -1) {
      return res.status(404).json({ message: "Borrow not found!" });
    }

    const bookId = allBorrows[borrowIdx].bookId;

    const allBooks = await readData("books");
    const bookIdx = allBooks.findIndex((b) => b.id === bookId);

    if (!allBooks[bookIdx].isBorrowed) {
      return res.status(404).json({ message: "this books is not borrowed!" });
    }

    allBooks[bookIdx].isBorrowed = false;
    writeRecords("books", allBooks);

    const now = new Date();
    const returnedAt = now.toISOString();

    allBorrows[borrowIdx].returnedAt = returnedAt;
    writeRecords("borrows", allBorrows);

    res.json({ message: "Book returned successfully!" });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

export default router;
