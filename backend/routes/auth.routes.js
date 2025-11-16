import express from "express";
const authRouter = express.Router();

import authController from "../controllers/auth.controller.js";

// Sample user route
authRouter.post("/login", authController.login);
authRouter.post("/register", authController.register);

export default authRouter;
