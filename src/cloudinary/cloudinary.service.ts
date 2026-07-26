import { Injectable, InternalServerErrorException, Inject } from '@nestjs/common';
import { UploadApiResponse } from 'cloudinary';
import * as fs from 'fs';
import { CLOUDINARY } from './cloudinary.provider';

@Injectable()
export class CloudinaryService {
  constructor(@Inject(CLOUDINARY) private cloudinary: any) {}

  async uploadLocalFile(filePath: string): Promise<UploadApiResponse> {
    try {
      const result = await this.cloudinary.uploader.upload(filePath, {
        folder: process.env.UPLOAD_DIR,
      });
      return result;
    } catch (error) {
      throw new InternalServerErrorException('Cloudinary upload failed');
    } finally {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
  }
}