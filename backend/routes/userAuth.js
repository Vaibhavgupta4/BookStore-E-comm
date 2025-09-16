const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null)  {
            return res.Status(401).json({message: "Authentication token is required"}); // if there isn't any token
        }

    jwt.verify(token, "bookstore123", (err, user) => {
        if (err) {
            return res.status(403).json({message: "Token is expired. please login again!"}); // if token is invalid
        }  
        req.user = user;
        next(); // pass the execution off to whatever request the client intended    
    });
};

module.exports = {authenticateToken}    ;