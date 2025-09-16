const router = require("express").Router();
const mongoose = require('mongoose');
const User = require("../models/user"); 
const { authenticateToken } = require("./userAuth");

//add book to favourite
router.put("/add-to-favourite", authenticateToken, async (req, res) => {
    try {
        const { bookid, id} = req.headers;
        const userData = await User.findById(id);
        const isBookInFavourite = userData.favourites.includes(bookid);
        if (isBookInFavourite) {
            return res.status(400).json({ message: "Book already in favourite" });
        }
        await User.findByIdAndUpdate(id, { $push: { favourites: bookid } });
        return res.status(200).json({ message: "Book added to favourite" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }
});

//remove book from favourite
router.put("/remove-from-favourite", authenticateToken, async (req, res) => {
    try {
        const { bookid, id} = req.headers;
        const userData = await User.findById(id);
        const isBookInFavourite = userData.favourites.includes(bookid);
        if (!isBookInFavourite) {
            return res.status(400).json({ message: "Book not in favourite" });
        }
        await User.findByIdAndUpdate(id, { $pull: { favourites: bookid } });
        return res.status(200).json({ message: "Book removed from favourite" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }
});

//get favourite books
router.get("/get-favourite-books", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const userData = await User.findById(id).populate('favourites');
        const favouriteBooks = userData.favourites;
        return res.json({status:"success", data: favouriteBooks});
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    }
});

module.exports = router;