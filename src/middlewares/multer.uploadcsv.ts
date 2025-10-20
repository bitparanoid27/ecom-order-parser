/* External modules  */

/* External modules required are */
import multer, { FileFilterCallback } from 'multer';
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

/* Defining the disk storage options */
const destinationPath = path.join(__dirname, '..', '..', 'uploads');

const storageOptions = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, destinationPath);
  },
  filename: (req, file, cb) => {
    const fileExtension = path.extname(file.originalname);
    const generatedFileName = uuidv4();
    cb(null, `${generatedFileName}${fileExtension}`);
  },
});

/* File filters */
const fileFilterOptions = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (file.mimetype === 'text/csv' || file.originalname.endsWith('.txt')) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only CSV and TXT are allowed.'));
  }
};

/* Create multer instance */
const uploadCSVMiddleware = multer({
  storage: storageOptions,
  fileFilter: fileFilterOptions,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default uploadCSVMiddleware;
