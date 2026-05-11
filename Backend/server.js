import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/Book.js";

dotenv.config();
s
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;
const MongoDbUrl = process.env.MONGO_URI;

mongoose
  .connect(MongoDbUrl)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/books", async (req, res) => {
    try {
        const { title, author, publishYear } = req.body;
        if (!title || !author || !publishYear) {
            return res.status(400).send({
                message: "Send All required Fields"
            });
        }

        const newBook = new Book({
            title,
            author,
            publishYear
        });

        await newBook.save();

        return res.status(201).send(newBook);
    } catch (error) {
        res.status(500).send({ message: "Internal Server Error" });
    }
});

app.get("/books", async (req, res) => {
    try {
        const books = await Book.find({});
        return res.status(200).send(books);
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Internal Server Error" });
    }

})

app.get("/books/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).send({ message: "Book not found" });
        } else {
            return res.status(200).send(book);
        }
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Internal Server Error" });
    }
});

app.put("/books/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { title, author, publishYear } = req.body;

    if (!title || !author || !publishYear) {
      return res.status(400).send({
        message: "Send all required fields: title, author, publishYear",
      });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      id,
      {
        title,
        author,
        publishYear,
      },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).send({
        message: "Book not found",
      });
    }

    return res.status(200).send(updatedBook);
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      message: "Internal Server Error",
    });
  }
});

app.delete("/book/:id",(req,res)=>{
  try{
    const{id}=req.params
    const deletedBook = await Book.findByIdAndDelete(id);
    
  if(!deletedBook){
    return res.status(404).send({
      message:"Book Not found0"
    })
  } return res.status(200).send({
      message: "Book deleted successfully",
    });
  }catch (error) {
    console.log(error);
    return res.status(500).send({
      message: "Internal Server Error",
    });
  }
});


app.listen(PORT, () => {
  console.log(`App is running on port: ${PORT}`);
});