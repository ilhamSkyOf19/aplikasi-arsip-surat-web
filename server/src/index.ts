import dotenv from "dotenv";
dotenv.config();
import express from "express";

// init express
const app = express();

// api test
app.get("/", (_, res) => {
  res.send("Hello World!");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
