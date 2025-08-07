import express from "express";
import cors from "cors";
import { users } from "./data.js";

const PORT = 3000;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/message", async (req, res) => {
  res.json({ message: "Hello from the express" });
});

app.get("/users", async (req, res) => {
  try {
    res.json(users);
  } catch (error) {
    console.error("Error: ", error);
  }
});

app.listen(PORT, () => {
  console.log("Server is running in", PORT);
});
