const router = require('express').Router();
const User = require('../models/user');
const { authenticateToken } = require('./userAuth');

// Add to cart 
router.put('/add-to-cart', authenticateToken, async (req, res) => {
    try {
        const {bookid, id} = req.headers; // bookid from frontend, id from token
        const userData = await User.findById(id);
        const isBookInCart = userData.cart.includes(bookid);

        if (isBookInCart) {
            return res.status(400).json({message: "Book is already in cart"});
        }
        await User.findByIdAndUpdate(id, {
            $push: {cart: bookid}
        });
        res.status(200).json({message: "Book added to cart"});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "An error occured"});
    }
});

// Remove from cart
router.put('/delete-from-cart', authenticateToken, async (req, res) => {
    try {
        const {bookid, id} = req.headers; // bookid from frontend, id from token
        const userData = await User.findById(id);
        const isBookInCart = userData.cart.includes(bookid);
        if (!isBookInCart) {
            return res.status(400).json({message: "Book not in cart"});
        }
        await User.findByIdAndUpdate(id, {
            $pull: {cart: bookid}
        });
        res.status(200).json({message: "Book removed from cart"});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: error.message});
    }
});
        
// Get cart items
router.get('/get-cart-items', authenticateToken, async (req, res) => {
    try {
        const {id} = req.headers; // id from token
        const userData = await User.findById(id).populate('cart');
        const cartItems = userData.cart.reverse(); // to show latest added items first
        res.status(200).json({status: "success", data: cartItems});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "An error occured"});
    }
});


module.exports = router;