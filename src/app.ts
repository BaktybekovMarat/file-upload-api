import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import "dotenv/config";
import path from "node:path";
import fs from "node:fs";
import uploadRouter from "./routes/upload.js";
import multer from "multer";
import helmet from "helmet";
const app = express();
const PORT = Number(process.env.PORT ?? 3000);
const UPLOAD_DIR = process.env.UPLOAD_DIR ?? "uploads";
const uploadDir = path.resolve(UPLOAD_DIR);

fs.mkdirSync(uploadDir, { recursive: true });
app.use(helmet());
app.use(express.json());
app.use("/api/upload", uploadRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof Error && "code" in err) {
    if (err.code === "ENOENT") {
      return res.status(404).json({
        success: false,
        error: "File not found",
      });
    }
  }
  if (err instanceof Error) {
    if (
      err.message === "Invalid file type" ||
      err.message === "Invalid file extension"
    ) {
      return res.status(400).json({
        success: false,
        error: err.message,
      });
    }
  }
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        success: false,
        error: err.message,
      });
    }
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
  return res.status(500).json({
    success: false,
    error: "INTERNAL SERVER ERROR",
  });
});

app.listen(PORT, () => {
  console.log(`You port listen here:`, `http://localhost:${PORT}`);
});
