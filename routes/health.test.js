const request = require('supertest');
const express = require('express');
const healthRouter = require('./health');

const app = express();
app.use(healthRouter);

describe('Health endpoint', () => {
  it('GET / should return 200 and OK', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.text).toBe('OK');
  });

  it('POST / should return 404', async () => {
    const response = await request(app).post('/');
    expect(response.status).toBe(404);
  });

  it('GET /nonexistent should return 404', async () => {
    const response = await request(app).get('/nonexistent');
    expect(response.status).toBe(404);
  });
});