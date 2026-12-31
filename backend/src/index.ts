import express, { type Application } from "express";
import config from "dotenv";
import { prova } from "../src/utils/sheetExec.js";

// Import Routes
import employeeRoutes from "./routes/employeeRoutes.js";

const app: Application = express();

// body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/usr", employeeRoutes);

const PORT = 5001;

const server = app.listen(PORT, () => {
  console.log("Server running on port : " + PORT);
});

prova().then(() => {
  console.log("fatt0");
});
