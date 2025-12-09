import { NextFunction, Request, Response } from 'express';
import { Router } from 'express';
import multer from 'multer';

import { auth } from '../../../middleware/auth.middleware';

import { UploadController } from '../controllers/upload.controller';
import { UploadService } from '../services/upload.service';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const uploadController = new UploadController(new UploadService());

router.post('/upload', upload.array('files', 5), auth, uploadController.uploadFile);

export default router;
