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

app.post("/add-user", async (req, res) => {
  try {
    const postBody = req.body;
    const newPost = {
      id: users.length + 1,
      ...postBody,
    };

    if (!postBody) {
      res.json({ message: "Please add some data" });
      return;
    }
    users.push(newPost);
    res.json({ message: "User added successfully" });
  } catch (error) {
    console.error("Error: ", error);
  }
});

app.delete("/delete-user/:id", (req, res) => {
  try {
    const { id } = req.params;

    // Convert id to number (because your data uses numbers)
    const userId = parseInt(id);

    // Find the index of the user with matching id
    const index = users.findIndex((user) => user.id === userId);

    // If user not found
    if (index === -1) {
      return res.status(404).json({ message: "User not found!" });
    }

    // Remove the user from array
    users.splice(index, 1);

    res.json({ message: "Successfully removed user!" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Server error while deleting user!" });
  }
});

app.listen(PORT, () => {
  console.log("Server is running in", PORT);
});
