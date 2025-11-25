import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.send("this API is not working");
});

app.use("/api", userRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port localhost:${PORT}`);
});