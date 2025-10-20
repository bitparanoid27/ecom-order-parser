/* External modules are imported here */

import express from 'express';
const router = express.Router();

/* Internal modules imported here */
import csvUploader from '@/controllers/fileUploader';
import uploadCSVMiddleware from '@/middlewares/multer.uploadcsv';

router.post('/uploads', uploadCSVMiddleware.single('file'), csvUploader);

export default router;
