import express from "express"
import Book from "../models/Book.js"

const router = express.Router()

router.post("/books", async (req, res) => {
  try {
    let books = req.body;

    if (!books || typeof books !== "object") {
      return res.status(400).send({
        message: "Please send a book object or an array of books",
      });
    }

    if (!Array.isArray(books)) {
      books = [books];
    }

    // Check every book has required fields
    for (const book of books) {
      if (!book.title || !book.author || !book.publishYear) {
        return res.status(400).send({
          message: "Each book must have title, author, and publishYear",
        });
      }
    }

    const createdBooks = await Book.insertMany(books);

    return res.status(201).send({
      message: books.length === 1 ? "Book created successfully" : "Books created successfully",
      data: createdBooks,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      message: "Internal Server Error",
    });
  }
});
router.get("/books", async (req, res) => {
    try {
        const books = await Book.find({})
        return res.status(200).send(books)
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: "Internal Server Error" })
    }
})

router.get("/books/:id", async (req, res) => {
    try {
        const { id } = req.params
        const book = await Book.findById(id)
        if (!book) {
            return res.status(404).send({ message: "Book not found" })
        }
        return res.status(200).send(book)
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: "Internal Server Error" })
    }
})

router.put("/books/:id", async (req, res) => {
    try {
        const { id } = req.params
        const { title, author, publishYear } = req.body

        if (!title || !author || !publishYear) {
            return res.status(400).send({
                message: "Send all required fields: title, author, publishYear",
            })
        }

        const updatedBook = await Book.findByIdAndUpdate(
            id,
            {
                title,
                author,
                publishYear,
            },
            { new: true }
        )

        if (!updatedBook) {
            return res.status(404).send({
                message: "Book not found",
            })
        }

        return res.status(200).send(updatedBook)
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message: "Internal Server Error",
        })
    }
})

router.delete("/books/:id", async (req, res) => {
    try {
        const { id } = req.params
        const deletedBook = await Book.findByIdAndDelete(id)

        if (!deletedBook) {
            return res.status(404).send({
                message: "Book not found"
            })
        }

        return res.status(200).send({
            message: "Book deleted successfully",
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message: "Internal Server Error",
        })
    }
})

export default router

