import { createOrder } from "../services/order.service.js";

const createNewOrder = async (req, res) => {
  try {
    const { attendee, event, tickets } = req.body;

    const totalAmount = tickets.reduce((sum, t) => {
      return sum + t.price * t.quantity;
    }, 0);

    const orderData = {
      attendee,
      event,
      tickets,
      totalAmount,
    };
    const order = await createOrder(orderData);
    res
      .status(201)
      .json({ data: order, message: "Order created successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default { createNewOrder };
