import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ health check
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// routes nanti di sini

app.use(errorHandler);

export default app;