import users from "../models/userModels.js";

export const getAllUsers = (req, res) => {
  try {

    if (users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getAllbyid = (req, res) => {
  try {
    const { id } = req.params;
    const user= users.find((b) => b.id === parseInt(id));

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};