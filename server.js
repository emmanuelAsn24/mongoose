const express = require("express");
const app = express();
require("dotenv").config();
require("./config/database");
const port = 3000;
const User = require("./models/user");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/user", async (req, res) => {
  const body = req.body;
  const data = await User.create(body);
  res.send(data);
});

app.get("/user", async (req, res) => {
  const data = await User.find({});
  res.send(data);
});

app.delete("/user/:id", async (req, res) => {
  const { id } = req.params;
  const data = await User.findByIdAndDelete({ _id: id });
  res.send(data);
});

app.put("/user/:id", async (req, res) => {
  const { id } = req.params;
  const body = req.body
  const data = await User.findByIdAndUpdate({ _id: id },{...body},{returnDocument:"after"});
  res.send(data);
});

app.listen(port, "127.0.0.1", () => {
  console.log("server started");
});
