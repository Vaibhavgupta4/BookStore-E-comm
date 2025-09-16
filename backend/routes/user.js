const router = require("express").Router();
const user = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { authenticateToken } = require("./userAuth"); 

//sign up
router.post("/signup", async (req, res) => {
    try {
        const {username, email, password, address} = req.body;

        if (username.length < 4) {
            return res.status(400).json({ message: "username must be at least 4 characters long" });
        }
        //check username already exists
        const existingUsername = await user.findOne({ username: username});
        if (existingUsername) {
            return res.status(400).json({ message: "username already exists" });
        }
          //check email already exists
        const existingEmail = await user.findOne({ email: email});
        if (existingEmail) {
            return res.status(400).json({ message: "email already exists" });
        } 

          //check password's length
        if (password.length <=4 ) {
            return res.status(400).json({ message: "password must be at least 5 characters long" });
        }


        //hash password
        const hashedPassword = await bcrypt.hash(password, 10); 

        const newUser = new user({
            username: username,
            email: email,
            password: hashedPassword,
            address: address
        });
        await newUser.save();
        res.status(200).json({ message: "Signup successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }   
});

//login
router.post("/login", async (req, res) => {
    try {
        const {username, password} = req.body;

        const existingUser = await user.findOne({ username: username});
        if (!existingUser) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        await bcrypt.compare(password, existingUser.password, (err, data) => {
            if (data) {
                const authClaims = {username: existingUser.username, role: existingUser.role};
                const token = jwt.sign({authClaims}, "bookstore123", {expiresIn: '30d'});

                return res.status(200).json({ id: existingUser._id, role: existingUser.role, token: token });  
    }
            else {
                return res.status(400).json({ message: "Invalid credentials" });
            }});
    } 
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }   
});

//get all users
router.get("/get-user-information",authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const data = await user.findById(id).select("-password");
        res.status(200).json(data);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }
});

//update address
router.put("/update-address", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const { address } = req.body;
        await user.findByIdAndUpdate(id, { address: address });
        res.status(200).json({ message: "Address updated successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error" });
    }
});

module.exports = router;