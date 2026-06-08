# Express Health API

A minimal Node.js Express API that provides a single `GET /health` endpoint returning HTTP 200 with plain text body `OK`.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   The server will run on port 3000 by default (set `PORT` environment variable to change).

3. Test the endpoint:
   ```bash
   curl http://localhost:3000/health
   # Response: OK (status 200)
   ```

## Running Tests

```bash
npm test
```

## Project Structure

- `server.js` – Entry point
- `app.js` – Express app configuration
- `routes/health.js` – Health route definition
- `tests/` – Jest test suites

## License

MIT
