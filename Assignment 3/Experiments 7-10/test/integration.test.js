const test = require('node:test');
const assert = require('node:assert/strict');
const { execFile, spawn } = require('node:child_process');
const { promisify } = require('node:util');
const path = require('node:path');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { connectToDatabase } = require('../config/db');

const run = promisify(execFile);
const root = path.resolve(__dirname, '..');

// This test starts a temporary real mongod. It never uses the configured database.
test('Experiments 7–9 against a temporary MongoDB server', { timeout: 300000 }, async () => {
  let mongo, client, server;
  try {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();
    const env = { ...process.env, MONGODB_URI: uri, PORT: '0' };
    const connection = await connectToDatabase(uri);
    client = connection.client;
    const { db, students } = connection;

    const setup = await run(process.execPath, ['experiments/experiment7.js'], { cwd: root, env });
    assert.match(setup.stdout, /students \(created\)/);
    assert.equal((await db.listCollections({ name: 'students' }).toArray()).length, 1);

    const first = await run(process.execPath, ['experiments/experiment8.js'], { cwd: root, env });
    assert.match(first.stdout, /Inserted count: 5/);
    assert.match(first.stdout, /Update matched: 1 modified: 1/);
    assert.match(first.stdout, /Deleted count: 1/);
    assert.equal(await students.countDocuments({}), 4);
    assert.equal((await students.findOne({ email: 'rahul.exp8@example.com' })).age, 22);
    assert.equal(await students.countDocuments({ age: { $gt: 20 } }), 3);
    assert.equal(await students.countDocuments({ email: 'sara.exp8@example.com' }), 0);

    const second = await run(process.execPath, ['experiments/experiment8.js'], { cwd: root, env });
    assert.match(second.stdout, /Inserted count: 1/);
    assert.equal(await students.countDocuments({}), 4);

    server = spawn(process.execPath, ['server.js'], { cwd: root, env });
    const base = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('API startup timed out')), 15000);
      server.stdout.on('data', chunk => {
        const match = chunk.toString().match(/http:\/\/localhost:(\d+)/);
        if (match) {
          clearTimeout(timer);
          resolve(`http://127.0.0.1:${match[1]}`);
        }
      });
      server.once('exit', code => {
        clearTimeout(timer);
        reject(new Error(`API exited before startup: ${code}`));
      });
      server.once('error', reject);
    });

    async function request(method, url, body, raw = false) {
      const args = ['--silent', '--show-error', '--request', method, '--write-out', '\n%{http_code}'];
      if (body !== undefined) {
        args.push('--header', 'Content-Type: application/json', '--data-raw', raw ? body : JSON.stringify(body));
      }
      args.push(base + url);
      const curl = process.platform === 'win32' ? 'curl.exe' : 'curl';
      const { stdout } = await run(curl, args);
      const split = stdout.lastIndexOf('\n');
      return { status: Number(stdout.slice(split + 1)), data: JSON.parse(stdout.slice(0, split)) };
    }
    const student = { name: 'Test Student', age: 21, course: 'FSD', email: 'test@example.com' };
    const created = await request('POST', '/students', student);
    assert.equal(created.status, 201);
    const id = created.data._id;
    assert.equal((await students.findOne({ email: student.email })).age, 21);
    const listed = await request('GET', '/students');
    assert.equal(listed.status, 200);
    assert.equal(listed.data.length, 5);
    const updated = await request('PUT', `/students/${id}`, { ...student, age: 22 });
    assert.equal(updated.status, 200);
    assert.equal(updated.data.age, 22);
    assert.equal((await students.findOne({ email: student.email })).age, 22);
    assert.equal((await request('DELETE', `/students/${id}`)).status, 200);
    assert.equal(await students.countDocuments({ email: student.email }), 0);
    assert.equal((await request('DELETE', `/students/${id}`)).status, 404);
    assert.equal((await request('PUT', `/students/${id}`, student)).status, 404);
    assert.equal((await request('DELETE', '/students/bad-id')).status, 400);
    assert.equal((await request('PUT', '/students/bad-id', student)).status, 400);
    assert.equal((await request('POST', '/students', { name: 'Incomplete' })).status, 400);
    assert.equal((await request('POST', '/students', '{', true)).status, 400);
  } finally {
    if (server && server.exitCode === null) server.kill();
    if (client) await client.close();
    if (mongo) await mongo.stop();
  }
});
