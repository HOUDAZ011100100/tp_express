import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

export async function registerUser(req, res) {
  const user = req.body;
  const salt = await bcrypt.genSalt();
  user.password = await bcrypt.hash(user.password, salt);
  await User.create(user);
  res.status(201).json({ message: "User bien enregistré" });
}
export async function loginUser(req, res) {
  const { userName, password } = req.body || {};
  if (!userName || !password) {
    return res.status(400).json({ message: "Identifiants obligatoires" });
  }
  const user = await User.findOne({ userName });
  if (!user) {
    return res.status(401).json({ message: "Utilisateur non trouvé" });
  }
  const ress = await bcrypt.compare(password, user.password);
  if (!ress) {
    return res.status(401).json({ message: "Mot de passe incorrect" });
  }

  const token = jwt.sign(
    { username: user.userName, role: user.role },
    process.env.SECRET_KEY,
    { algorithm: "HS256", expiresIn: "1h" },
  );
  return res.json({
    message: "Connexion réussie",
    token,
  });
}
