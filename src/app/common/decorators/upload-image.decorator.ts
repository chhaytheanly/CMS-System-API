// src/common/decorators/upload-image.decorator.ts
import { applyDecorators, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

interface UploadImageOptions {
  fieldName?: string; // form field name
  destination?: string; // folder to save
  maxSizeMB?: number; // file size limit
}

export function UploadImage(options?: UploadImageOptions) {
  const fieldName = options?.fieldName || 'avatar';
  const destination = options?.destination || './public/images';
  const maxSize = (options?.maxSizeMB || 2) * 1024 * 1024; // default 2MB

  return applyDecorators(
    UseInterceptors(
      FileInterceptor(fieldName, {
        storage: diskStorage({
          destination,
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            cb(null, `${fieldName}-${uniqueSuffix}${ext}`);
          },
        }),
        fileFilter: (req, file, cb) => {
          if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
            return cb(new Error('Only image files are allowed!'), false);
          }
          cb(null, true);
        },
        limits: { fileSize: maxSize },
      }),
    ),
  );
}