import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { createUser, getUserByEmail } from "../services/user.service.js";

dotenv.config();

const SECRET = process.env.SECRET_KEY;

const login = async (req, res) => {
  const { email, password } = req.body;

  let getUser = await getUserByEmail(email);

  if (!getUser) {
    return res.status(400).json({ message: "Invalid email" });
  }

  const isMatch = bcrypt.compareSync(password, getUser.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const token = jwt.sign({ id: getUser.id }, SECRET, { expiresIn: "1d" });

  res.json({
    message: "Login successful",
    token,
    user: {
      id: getUser.id,
      name: getUser.name,
      email: getUser.email,
      role: getUser.role,
    },
  });
};

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const passwordHash = bcrypt.hashSync(password, 10);

    const user = await createUser({
      name,
      email,
      password: passwordHash,
      role,
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default {
  login,
  register,
};
