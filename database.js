const mongoose = require("mongoose");
const uri = process.env.MONGO_URI;

console.log(uri);

class Database {
  constructor() {
    this.__connect();
  }
  __connect() {
    mongoose
      .connect(uri)
      .then(() => {
        console.log("Database connection successful");
      })
      .catch((err) => {
        console.error("Database connection error:", err);
      });
  }
}

module.exports = new Database();
