import express from "express";
import upload from "../config/multer.js";
import { rateLimit } from "express-rate-limit";

import {
  validateFieldsFiles,
  validateMultipleFiles,
  validateSingleFile,
} from "../middleware/validation.js";
import {
  uploadSingleFile,
  uploadMultipleFiles,
  uploadFieldsFiles,
  listFiles,
  getFile,
  deleteFile,
} from "../controllers/uploadController.js";

const router = express.Router();

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  statusCode: 429,
  message: {
    error: "Too many requests, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  "/single",
  uploadLimiter,
  upload.single("file"),
  validateSingleFile,
  uploadSingleFile,
);
router.post(
  "/multiple",
  uploadLimiter,
  upload.array("files", 5),
  validateMultipleFiles,
  uploadMultipleFiles,
);
router.post(
  "/fields",
  uploadLimiter,
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "documents", maxCount: 3 },
  ]),
  validateFieldsFiles,
  uploadFieldsFiles,
);
router.get("/files", listFiles);
router.get("/file/:filename", getFile);
router.delete("/file/:filename", deleteFile);
export default router;
