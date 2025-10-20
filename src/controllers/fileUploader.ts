/* External modules imported here */

import { Request, Response, NextFunction } from 'express';

const csvUploader = (req: Request, res: Response, next: NextFunction) => {
  try {
    // If this code runs, it means Multer (the bouncer) was successful.
    // Multer attaches the file information to the `req` object.
    console.log('File successfully uploaded:', req.file);

    // For testing, let's do a basic check.
    if (!req.file) {
      // If for some reason there's no file, send an error.
      return res.status(400).json({ message: 'Error: File not provided!' });
    }

    // Send a success response back to the client!
    res.status(201).json({
      message: 'File uploaded successfully!',
      filename: req.file.filename, // Send back the new unique filename
      path: req.file.path,
    });
  } catch (error) {
    // If any other error happens, pass it to the global error handler.
    next(error);
  }
};

export default csvUploader;
