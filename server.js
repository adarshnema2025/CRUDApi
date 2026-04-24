const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// PORT (IMPORTANT for deployment)
const PORT = process.env.PORT || 5000;

// connect DB first, then start server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));