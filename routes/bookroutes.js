const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

/* CREATE */
router.post("/", async (req, res) => {
  const data = req.body;
  const books = await Book.insertMany(data);
  res.status(201).json(books);
});

/* READ - ALL */
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

/* READ - BY CATEGORY */
router.get("/category/:cat", async (req, res) => {
  const books = await Book.find({ category: req.params.cat });
  res.json(books);
});

/* READ - AFTER 2015 */
router.get("/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});

/* UPDATE - COPIES */
router.put("/copies/:id", async (req, res) => {
  const { change } = req.body;

  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.availableCopies + change < 0) {
    return res.status(400).json({ message: "Negative stock not allowed" });
  }

  book.availableCopies += change;
  await book.save();

  res.json(book);
});

/* UPDATE - CATEGORY */
router.put("/category/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category },
    { new: true }
  );

  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.availableCopies === 0) {
    await book.deleteOne();
    res.json({ message: "Book deleted" });
  } else {
    res.status(400).json({ message: "Book still has copies" });
  }
});

module.exports = router;
