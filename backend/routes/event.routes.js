import express from "express";
const eventRouter = express.Router();

import eventControler from "../controllers/event.controller.js";

// Sample user route
eventRouter.post("", eventControler.createNewEvent);
eventRouter.get("", eventControler.getEventList);
eventRouter.get("/:id", eventControler.getEventDetailsById);

export default eventRouter;
