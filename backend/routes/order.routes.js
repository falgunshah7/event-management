import express from "express";
const orderRouter = express.Router();

import orderController from "../controllers/order.controller.js";

// Sample user route
orderRouter.post("", orderController.createNewOrder);

export default orderRouter;
