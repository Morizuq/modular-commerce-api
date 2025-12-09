import { v2 as cloudinary } from 'cloudinary';

import { env } from '../../../config/env-config';

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

export class UploadService {
  async uploadFile(buffer: Buffer, key: string, mime: string) {
    return await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          public_id: key,
          resource_type: 'auto',
        },
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        },
      );

      stream.end(buffer);
    });
  }

  async getSignedUrl(publicId: string) {
    return cloudinary.url(publicId, {
      secure: true,
    });
  }
}
