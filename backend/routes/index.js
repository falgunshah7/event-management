const basePath = "/api";
import authRouter from "./auth.routes.js";
import eventRouter from "./event.routes.js";
import orderRouter from "./order.routes.js";

export const routes = (app) => {
  app.use(`${basePath}/auth`, authRouter);
  app.use(`${basePath}/events`, eventRouter);
  app.use(`${basePath}/orders`, orderRouter);
};
