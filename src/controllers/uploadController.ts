import { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import "dotenv/config";

interface FileInfo {
  originalName: string;
  fileName: string;
  mimeType: string;
  size: number;
}

const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR ?? "uploads");

export function uploadSingleFile(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: "No file uploaded",
    });
  }
  return res.status(201).json({
    success: true,
    file: {
      originalName: req.file.originalname,
      fileName: req.file.filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
    },
  });
}

export function uploadMultipleFiles(req: Request, res: Response) {
  if (!Array.isArray(req.files) || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      error: "No files uploaded or invalid files",
    });
  }
  return res.status(201).json({
    success: true,
    files: req.files.map((file) => ({
      originalName: file.originalname,
      fileName: file.filename,
      mimeType: file.mimetype,
      size: file.size,
    })),
  });
}

export function uploadFieldsFiles(req: Request, res: Response) {
  if (
    !req.files ||
    Array.isArray(req.files) ||
    !Object.values(req.files).some((files) => files.length > 0)
  ) {
    return res.status(400).json({
      success: false,
      error: "No files uploaded or invalid files",
    });
  }
  const files: Record<string, FileInfo[]> = {};
  for (const [fieldName, fieldFiles] of Object.entries(req.files)) {
    files[fieldName] = fieldFiles.map((file) => ({
      originalName: file.originalname,
      fileName: file.filename,
      mimeType: file.mimetype,
      size: file.size,
    }));
  }

  return res.status(201).json({
    success: true,
    files,
  });
}

export async function listFiles(req: Request, res: Response) {
  const files = await fs.promises.readdir(UPLOAD_DIR);

  return res.status(200).json({ success: true, files });
}

export function getFile(req: Request, res: Response) {
  const filename = req.params.filename;

  if (typeof filename !== "string" || !filename) {
    return res.status(400).json({
      success: false,
      error: "Invalid filename",
    });
  }
  return res.sendFile(filename, {
    root: UPLOAD_DIR,
  });
}

export async function deleteFile(req: Request, res: Response) {
  const filename = req.params.filename;

  if (
    typeof filename !== "string" ||
    !filename ||
    filename === "." ||
    filename === ".." ||
    filename !== path.basename(filename)
  ) {
    return res.status(400).json({
      success: false,
      error: "Invalid filename",
    });
  }

  const filePath = path.join(UPLOAD_DIR, filename);
  await fs.promises.unlink(filePath);
  return res.status(200).json({
    success: true,
  });
}
