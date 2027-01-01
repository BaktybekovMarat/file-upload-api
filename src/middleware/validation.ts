import { type Request, type Response, type NextFunction } from "express";

export function validateSingleFile(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: "No file uploaded",
    });
  }
  return next();
}
export function validateMultipleFiles(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!Array.isArray(req.files) || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      error: "No files uploaded or invalid files",
    });
  }
  return next();
}
export function validateFieldsFiles(
  req: Request,
  res: Response,
  next: NextFunction,
) {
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

  return next();
}
export function validateList(req: Request, res: Response, next: NextFunction) {}
export function validateFiles(
  req: Request,
  res: Response,
  next: NextFunction,
) {}
export function validateDelete(
  req: Request,
  res: Response,
  next: NextFunction,
) {}
