import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

const userData = [
  {
    id: 101,
    name: "cm",
    email: "cmrj88@gmail.com",
  },
];

const registerData = [];

app.get("/", (req, res) => {
  res.status(200).json({
    message: "welcome user",
  });
});

app.get("/user", (req, res) => {
  try {
    res.status(200).json({ message: "data received", userData });
  } catch (err) {
    console.error("error:", err.message);
    res.status(500).json({ message: "internal server error" });
  }
});

app.post("/create", (req, res) => {
  try {
    const { name, email } = req.body;
    const newUser = {
      id: userData.length + 1,
      name,
      email,
    };
    userData.push(newUser);
    res.status(201).json({ message: "user created", newUser });
  } catch (err) {
    console.error("error:", err.message);
    res.status(500).json({ message: "error creating user" });
  }
});

app.get("/userByid/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = userData.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }
  res.status(200).json({ message: "user found", user });
});

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});