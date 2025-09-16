const router = require("express").Router();
const User = require("../models/user"); // Capitalize for model
const Book = require("../models/book"); // Import the Book model
const jwt = require("jsonwebtoken");
const { authenticateToken } = require("./userAuth"); 

//add book
router.post("/add-book", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const userDoc = await User.findById(id); // Use a different variable name
        if (!userDoc || userDoc.role !== "admin") {
            return res.status(400).json({ message: "You dont have access to admin work" });
        }
        const book = new Book({
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language
        });
        await book.save();
        res.status(200).json({ message: "Book added successfully" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }
});

//update book
router.put("/update-book/:id", authenticateToken, async (req, res) => {
    try {
        const bookId = req.params.id;
        const updatedBook = await Book.findByIdAndUpdate(bookId, 
            {
                url: req.body.url,
                title: req.body.title,
                author: req.body.author,
                price: req.body.price,
                desc: req.body.desc,
                language: req.body.language
            },
            { new: true }
        );
        
        if (!updatedBook) {
            return res.status(404).json({ message: "Book not found" });
        }
        
        res.status(200).json({ 
            message: "Book updated successfully",
            book: updatedBook 
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    }
});

//delete book
router.delete("/delete-book/:id", authenticateToken, async (req, res) => {
    try {
        const bookId = req.params.id;
        await Book.findByIdAndDelete(bookId);    
        res.status(200).json({ message: "Book deleted successfully" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    }
});

//get all books
router.get("/get-books", async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        return res.json({
            status: "success",  
            data: books,
        });
    }   
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }   
});

//get recently added books limit 4
router.get("/get-recent-books", async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 }).limit(4);
        return res.json({
            status: "success",  
            data: books,
        });
    }   
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }   
});

//get book by id
router.get("/get-book/:id", async (req, res) => {
    try {
        const bookId = req.params.id;
        const book = await Book.findById(bookId);
        return res.json({
            status: "success",  
            data: book,
        });
    }   
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }   
});


module.exports = router;