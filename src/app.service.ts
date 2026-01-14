import { BadRequestException, Injectable } from '@nestjs/common';
import { simpleParser } from 'mailparser';
import { FileData } from './types/FileData';

@Injectable()
export class AppService {
  async getAttachment(file: Express.Multer.File): Promise<FileData> {
    //File is required
    if (!file) {
      throw new BadRequestException('No file uploaded.');
    }

    //Parse the email file
    const emailParsed = await simpleParser(file.buffer, {});

    //If no attachments found, throw error
    if (emailParsed.attachments.length === 0) {
      throw new BadRequestException('No attachments found in the email.');
    }

    return {
      content: emailParsed.attachments[0].content,
      fileName: emailParsed.attachments[0].filename || 'attachment.json',
    };
  }
}
