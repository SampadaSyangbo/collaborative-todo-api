// Uses a separate test database, which is deleted after the run
const test = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const app = require('../src/app');

const URI = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/todo_app_test';

test('task API', async (t) => {
  await mongoose.connect(URI, { serverSelectionTimeoutMS: 5000 });
  await mongoose.connection.dropDatabase();
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}/api/tasks`;
  const call = async (method, path = '', body) => {
    const res = await fetch(base + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : body && JSON.stringify(body),
    });
    const text = await res.text();
    return { status: res.status, data: text ? JSON.parse(text) : null };
  };
  t.after(async () => {
    server.close();
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  const made = await call('POST', '', { title: '  Study  ' });
  assert.equal(made.status, 201);
  assert.equal(made.data.title, 'Study');
  assert.equal(made.data.isCompleted, false);
  const path = `/${made.data.id}`;

  assert.equal((await call('GET')).data.length, 1);
  assert.equal((await call('GET', path)).status, 200);
  assert.equal((await call('GET', '?completed=true')).data.length, 0);

  const updated = await call('PATCH', path, { isCompleted: true });
  assert.equal(updated.status, 200);
  assert.ok(updated.data.updatedAt > made.data.updatedAt);
  assert.equal((await call('GET', '?completed=true')).data.length, 1);
  assert.equal((await call('GET', '?completed=false')).data.length, 0);

  for (const body of [{}, { title: '   ' }, { title: 'a'.repeat(101) }, { title: 5 },
    { title: 'x', isCompleted: 'yes' }, { title: 'x', dueDate: 'soon' }, { title: 'x', owner: 'me' },
    '{bad json', '[]']) {
    assert.equal((await call('POST', '', body)).status, 400, JSON.stringify(body));
  }
  assert.equal((await call('PATCH', path, { title: '' })).status, 400);
  assert.equal((await call('GET', '?completed=maybe')).status, 400);
  assert.equal((await call('GET', '/123')).status, 400);

  assert.equal((await call('DELETE', path)).status, 204);
  for (const method of ['GET', 'DELETE']) assert.equal((await call(method, path)).status, 404);
  assert.equal((await call('PATCH', path, { title: 'x' })).status, 404);
  assert.equal((await call('GET')).data.length, 0);
});
