import {
  Controller,
  HttpStatus,
  Post,
  Res,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express, Response } from 'express';
import { AppService } from './app.service';
import { FileData } from './types/FileData';

@Controller('api/files')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('parse-email/get-attachment')
  @UseInterceptors(FileInterceptor('file'))
  async getAttachment(
    @UploadedFile() file: Express.Multer.File,
    @Res({ passthrough: true }) res: Response,
  ): Promise<StreamableFile> {
    //Call attachment extraction logic
    const data: FileData = await this.appService.getAttachment(file);

    //Set response headers
    res.set({
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${data.fileName}"`,
    });
    //Set response status to 200 OK
    res.status(HttpStatus.OK);

    return new StreamableFile(data.content);
  }
}
