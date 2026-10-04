import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./Config/db.js";

import authRoutes from "./Routes/authRoutes.js";
import userRoutes from "./Routes/userRoutes.js";



// Load Environment Variables


dotenv.config();



// Connect MongoDB


connectDB();

// Create Express Application

const app = express();



// Middlewares


// Allow frontend to communicate with backend
app.use(cors());

// Read JSON data from request body
app.use(express.json());



// Routes


// Authentication routes
// Register: POST /api/auth/register
// Login:    POST /api/auth/login

app.use(
    "/api/auth",
    authRoutes
);


// User routes
// Profile: GET /api/users/profile

app.use(
    "/api/users",
    userRoutes
);



// Home / Test Route


app.get("/", (req, res) => {

    res.status(200).json({

        message: "Maternal Healthcare API is running"

    });

});



// Server Port


const PORT = process.env.PORT || 5000;

// Start Server


app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});