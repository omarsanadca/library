import express from "express";
import { nanoid } from "nanoid";

import { addData, readData, writeRecords } from "../utils/file-handling.js";
import fixBody from "../utils/fix-body.js";

const router = express.Router();

const acceptedProperties = ["name", "country"];

router.get("", async (req, res, next) => {
  try {
    const authors = await readData("authors");

    res.status(200).json({ message: "Get all authors", authors });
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

    const authors = await readData("authors");

    const authorIdx = authors.findIndex((author) => author.id === id);

    if (authorIdx === -1) {
      return res.status(404).json({ message: "Author Not Found!" });
    }

    res.json({ message: "Get author by id!", author: authors[authorIdx] });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

router.post("", async (req, res, next) => {
  try {
    const authorData = req.body;

    fixBody(authorData, acceptedProperties);

    const newAuthor = { id: nanoid(), ...authorData };

    addData("authors", newAuthor);

    res.json({ message: "Added author Successfully!" });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const authorData = req.body;

    fixBody(authorData, acceptedProperties);

    const { id } = req.params;

    const authors = await readData("authors");

    const authorIdx = authors.findIndex((author) => author.id === id);

    if (authorIdx === -1) {
      return res.status(404).json({ message: "Author Not Found!" });
    }

    authors[authorIdx] = { ...authors[authorIdx], ...authorData };

    writeRecords("authors", books);

    res.json({ message: "updated author!", author: authors[authorIdx] });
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

    const authors = await readData("authors");

    const authorIdx = authors.findIndex((author) => author.id === id);

    if (authorIdx === -1) {
      return res.status(404).json({ message: "Author Not Found!" });
    }

    authors.splice(authorIdx, 1);

    writeRecords("authors", authors);

    res.json({ message: "author deleted!" });
  } catch (err) {
    console.log(err.message);
    res
      .status(500)
      .json({ message: "Server Error!!", errMessage: err.message });
  }
});

export default router;
