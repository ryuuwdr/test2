import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import path from 'path';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/files/parse-email/get-attachment - Happy path', () => {
    const filePath = path.resolve(__dirname, './files/sample-email.eml');

    return request(app.getHttpServer())
      .post('/api/files/parse-email/get-attachment')
      .attach('file', filePath)
      .expect(200);
  });

  it('/api/files/parse-email/get-attachment - Sad path - no attachment sent', () => {
    const filePath = path.resolve(
      __dirname,
      './files/sample-email-no-attachment.eml',
    );

    return request(app.getHttpServer())
      .post('/api/files/parse-email/get-attachment')
      .attach('file', filePath)
      .expect(400);
  });
});
