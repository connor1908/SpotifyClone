import { clerkMiddleware } from "@clerk/express";
import express from "express";
import dotenv from "dotenv";
import fileUpload from "express-fileupload";
import path from "path";
import cors from "cors";
import fs from "fs";
import { createServer } from "http";
import cron from "node-cron";

import { initializeSocket } from "./lib/socket.js";
import { connectDB } from "./lib/db.js";

import userRoute from "./routes/userRoute.js";
import adminRoute from "./routes/adminRoute.js";
import authRoute from "./routes/authRoute.js";
import songRoute from "./routes/songRoute.js";
import albumRoute from "./routes/albumRoute.js";
import statsRoute from "./routes/statsRoute.js";

dotenv.config();

const __dirname = path.resolve();
const app = express();
const PORT = process.env.PORT;

// initialize socket
const httpServer = createServer(app);
initializeSocket(httpServer);

//to allow cross-origin requests
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  })
);

app.use(express.json()); //to parse req.body

app.use(clerkMiddleware()); //this will add auth to req obj => req.auth()

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: path.join(__dirname, "tmp"),
    createParentPath: true,
    limits: {
      fileSize: 10 * 1024 * 1024, //10MB max file size
    },
  })
);

// cron
const tempDir = path.join(process.cwd(), "tmp");
cron.schedule("0 * * * *", () => {
  // delete all files in tempDir
  fs.readdir(tempDir, (err, files) => {
    if (err) {
      console.error("Error reading tempDir:", err);
      return;
    }
    for (const file of files) {
      fs.unlink(path.join(tempDir, file), (err) => {
        if (err) {
          console.error("Failed to delete:", file, err);
        }
      });
    }
  });
});

app.use("/api/users", userRoute);
app.use("/api/auth", authRoute);
app.use("/api/admin", adminRoute);
app.use("/api/songs", songRoute);
app.use("/api/albums", albumRoute);
app.use("/api/stats", statsRoute);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
  });
}

//error handler
app.use((err, req, res, next) => {
  res.status(500).json({
    message:
      process.env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message,
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
