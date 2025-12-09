import { NextFunction, Request, Response } from 'express';

import { UploadService } from '../services/upload.service';

export class UploadController {
  private uploadService: UploadService;
  constructor(uploadService: UploadService) {
    this.uploadService = uploadService;
  }

  uploadFile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const files = req.files as Express.Multer.File[] | undefined;

      if (!files || files.length === 0) {
        res.status(400).json({ success: false, message: 'No file uploaded' });
        return;
      }

      const uploadedFiles = [];

      for (const file of files) {
        const { originalname, buffer, mimetype } = file;

        // Generate unique name
        const key = `${Date.now()}-${originalname}`;

        const uploadResult = (await this.uploadService.uploadFile(buffer, key, mimetype)) as {
          public_id: string;
          secure_url: string;
        };

        uploadedFiles.push({
          key: uploadResult.public_id,
          url: uploadResult.secure_url,
        });
      }

      res.json({ success: true, files: uploadedFiles });
    } catch (error) {
      console.error('Upload Error:', error);
      next(error);
    }
  };
}
