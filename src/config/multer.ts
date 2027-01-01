import multer from "multer";
import path from "node:path";
import { randomUUID } from "node:crypto";
import "dotenv/config";

const UPLOAD_DIR = process.env.UPLOAD_DIR ?? "uploads";
const uploadDir = path.resolve(UPLOAD_DIR);
const allowedExtensions = [".jpg", ".jpeg", ".png", ".pdf"];
const allowedFileTypes = (
  process.env.ALLOWED_FILE_TYPES ?? "image/jpeg,image/png,application/pdf"
)
  .split(",")
  .map((type) => type.trim().toLowerCase());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const id = randomUUID();
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `${id}${extension}`);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: Number(process.env.MAX_FILE_SIZE_BYTES ?? 5 * 1024 * 1024),
  },

  fileFilter: (req, file, cb) => {

    const extension = path.extname(file.originalname).toLowerCase();

    if (!allowedFileTypes.includes(file.mimetype.toLowerCase())) {
      return cb(new Error("Invalid file type"));
    }
    if (!allowedExtensions.includes(extension))
      return cb(new Error("Invalid file extension"));

    cb(null, true);
  },
});

export default upload;