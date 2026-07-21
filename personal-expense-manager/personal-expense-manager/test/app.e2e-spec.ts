import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Personal Expense Manager API is running!');
  });

  it('/expenses (POST) then (GET)', async () => {
    const createRes = await request(app.getHttpServer())
      .post('/expenses')
      .send({
        amount: 100000,
        description: 'Mua sách',
        category: 'Giáo dục',
        expenseDate: '2026-06-14T00:00:00.000Z',
      })
      .expect(201);

    expect(createRes.body.amount).toBe(100000);

    await request(app.getHttpServer()).get('/expenses').expect(200);
  });

  afterEach(async () => {
    await app.close();
  });
});
