import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import authRoutes from "./Routes/authRoutes.js";
import userRoutes from "./Routes/userRoutes.js";

dotenv.config();
connectDB();
const app = express();

app.use(cors());
app.use(express.json());
app.use(
    "/api/auth",
    authRoutes
);
app.use(
    "/api/users",
    userRoutes
);

app.get("/", (req, res) => {

    res.status(200).json({

        message: "Maternal Healthcare API is running"

    });

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});
