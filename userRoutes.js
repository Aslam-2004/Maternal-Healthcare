import express from "express";

import { protect } from "../Middleware/authMiddleware.js";

const router = express.Router();


router.get(
    "/profile",
    protect,
    (req, res) => {

        res.status(200).json({

            message: "Protected profile accessed",

            user: req.user

        });

    }
);


export default router;