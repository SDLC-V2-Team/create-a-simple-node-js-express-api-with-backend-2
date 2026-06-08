const request = require('supertest');
const express = require('express');

jest.mock('./routes/health', () => {
  const router = express.Router();
  router.get('/', (req, res) => res.status(200).send('OK'));
  return router;
});

const app = require('./app');

describe('GET /', () => {
  it('should return 200 and welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Health API – use GET /health');
  });
});

describe('GET /health', () => {
  it('should return 200 from health route', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('OK');
  });
});

describe('GET /unknown', () => {
  it('should return 404', async () => {
    const res = await request(app).get('/unknown');
    expect(res.statusCode).toBe(404);
  });
});