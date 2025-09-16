const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken }= require("./userAuth");
const Order = require("../models/order");
const Book = require("../models/book");

//place order
router.post("/place-order", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers; // id from token
        const { order } = req.body;
        for (const orderData of order) {
            const newOrder = new Order({user: id, book: orderData._id,});
            const orderDatafromDB = await newOrder.save();
            //save order id in user schema
            await User.findByIdAndUpdate(id, { $push: { orders: orderDatafromDB._id } });
            //clear cart after placing order
            await User.findByIdAndUpdate(id, { $pull: { cart: orderData._id } });
        }
        return res.status(200).json({ message: "Order placed successfully" });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    } 
});

//get order history of user
router.get("/get-order-history", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers; // id from token
        const userData = await User.findById(id).populate({path: "orders", populate: { path: "book" }});
        const orderData = userData.orders.reverse();
        return res.status(200).json({ message: "Order history fetched successfully", orderData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    }
});

//get all orders - admin
router.get("/get-all-orders", authenticateToken, async (req, res) => {
    try {
        // const { id } = req.headers; // id from token
        const userData = await User.find().populate({path: "book"}).populate({ path: "user" }).sort({ createdAt: -1});
        return res.status(200).json({ message: "All orders fetched successfully", userData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    } 
});

//update order status - admin            
router.put("/update-order-status", authenticateToken, async (req, res) => {     
    try {   
        const { id } = req.body; // order id
        const { status } = req.body;
        await Order.findByIdAndUpdate(id, { status });
        return res.status(200).json({ message: "Order status updated successfully" }); 
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "An error occured" });
    }
});     

     
module.exports = router;