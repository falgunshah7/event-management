import Order from "../models/order.model.js";

export const createOrder = async (orderData) => {
  return await Order.create(orderData);
};
