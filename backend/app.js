const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
require("./conn/conn");
const userRoute = require("./routes/user");
const bookRoute = require("./routes/book");
const favouriteRoute = require("./routes/favourite");
const cartRoute = require("./routes/cart");
const orderRoute = require("./routes/order");

//middlewares

app.use(cors());
app.use(express.json());

//routes    

app.use("/api/v1", userRoute);
app.use("/api/v1", bookRoute);
app.use("/api/v1", favouriteRoute);
app.use("/api/v1", cartRoute);
app.use("/api/v1", orderRoute);

//starting port
app.listen(process.env.PORT, () => {
    console.log(`Server started at port ${process.env.PORT}`);
});