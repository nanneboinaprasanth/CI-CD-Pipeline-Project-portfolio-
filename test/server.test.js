const assert = require('node:assert/strict');
const test = require('node:test');
const { createServer } = require('../src/server');

function startTestServer() {
  const server = createServer();

  return new Promise((resolve) => {
    server.listen(0, () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done))
      });
    });
  });
}

test('serves the portfolio landing page', async () => {
  const app = await startTestServer();

  try {
    const response = await fetch(`${app.baseUrl}/`);
    const body = await response.text();

    assert.equal(response.status, 200);
    assert.match(body, /Nanneboina/);
    assert.match(body, /DevOps Engineer/);
  } finally {
    await app.close();
  }
});

test('exposes a container health endpoint', async () => {
  const app = await startTestServer();

  try {
    const response = await fetch(`${app.baseUrl}/healthz`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'prasanth-devops-portfolio');
  } finally {
    await app.close();
  }
});
