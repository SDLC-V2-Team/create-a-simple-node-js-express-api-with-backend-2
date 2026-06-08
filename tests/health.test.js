const request = require('supertest');
const app = require('../app');

describe('GET /health', () => {
  it('responds with 200 and body "OK"', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('OK');
  });

  it('responds with plain text content-type', async () => {
    const response = await request(app).get('/health');
    expect(response.headers['content-type']).toMatch(/text\/plain/);
  });
});
