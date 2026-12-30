const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require("./config/connectionDB");
const cors = require("cors");
const path = require("path");

const favoriteRouter = require("./routes/favorite");


dotenv.config();

const PORT = process.env.PORT || 3000;
connectDB();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/", require("./routes/users"));
app.use("/recipe", require("./routes/recipe"));
app.use("/favorite", favoriteRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);   
})