import multer from "multer";
import path from "path";
import fs from "fs";

/* Ensure upload folder exists */
const uploadPath = "src/uploads";

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

/* Storage Config */
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadPath);
  },

  filename(req, file, cb) {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));
  },
});

/* File Filter*/
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpg|jpeg|png|pdf/;

  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;

  if (
    allowedTypes.test(ext) &&
    (mime === "image/jpeg" ||
      mime === "image/png" ||
      mime === "application/pdf")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, PDF files are allowed"), false);
  }
};

/* Upload Config */
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});