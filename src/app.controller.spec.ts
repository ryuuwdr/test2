import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { simpleParser } from 'mailparser';

jest.mock('mailparser', () => ({
  simpleParser: jest.fn(),
}));

function mockMulterFile(buffer: Buffer): Express.Multer.File {
  return {
    buffer,
  } as Express.Multer.File;
}

describe('AppController', () => {
  let appService: AppService;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appService = app.get<AppService>(AppService);
    jest.clearAllMocks();
  });

  describe('getAttachment() - No file sent', () => {
    it('should return 400 if no attachments found', async () => {
      //Mail sample
      const fileBuffer = Buffer.from('email');

      //Mocking simpleParser returned value
      (simpleParser as jest.Mock).mockResolvedValue({
        attachments: [],
      });

      const file = mockMulterFile(fileBuffer);

      try {
        await appService.getAttachment(file);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
      }
    });
  });

  describe('getAttachment() - file sent with attachment', () => {
    it('should return attachment content', async () => {
      const fileBuffer = Buffer.from('email');

      const mockAttachment = {
        content: Buffer.from('{"foo":"bar"}'),
        filename: 'test.json',
      };

      //Mocking simpleParser returned value with one attachment
      (simpleParser as jest.Mock).mockResolvedValue({
        attachments: [mockAttachment],
      });

      const file = mockMulterFile(fileBuffer);

      const result = await appService.getAttachment(file);

      expect(simpleParser).toHaveBeenCalledWith(fileBuffer, {});
      expect(result).toEqual({
        content: mockAttachment.content,
        fileName: 'test.json',
      });
    });
  });
});
