import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const matchingSource = await readFile(path.join(root, 'js/matching.js'), 'utf8');
const storageSource = await readFile(path.join(root, 'js/storage.js'), 'utf8');
const context = vm.createContext({ Date, Math, JSON, String, Array, Set, localStorage: { getItem(){return null}, setItem(){} } });
vm.runInContext(storageSource + '\nthis.store={db,freshDB,activeItems};', context);
vm.runInContext(matchingSource + '\nthis.api={calculateMatch,getMatches};', context);

test('sample workspace seeds eight demonstration reports', () => {
  assert.equal(context.store.db.items.length, 8);
  assert.equal(context.store.db.items.filter(x => x.sample).length, 8);
});

test('Smart Match identifies the sample bottle as a strong match', () => {
  const lost = context.store.db.items.find(x => x.id === 'FD-1001');
  const found = context.store.db.items.find(x => x.id === 'FD-1002');
  const result = context.api.calculateMatch(lost, found);
  assert.ok(result.score >= 80, `Expected >=80, got ${result.score}`);
  assert.equal(result.level, 'strong');
});

test('Smart Match identifies the sample calculator as a strong match', () => {
  const lost = context.store.db.items.find(x => x.id === 'FD-1003');
  const found = context.store.db.items.find(x => x.id === 'FD-1004');
  const result = context.api.calculateMatch(lost, found);
  assert.ok(result.score >= 80, `Expected >=80, got ${result.score}`);
});

test('matching excludes returned items from active candidates', () => {
  const item = context.store.db.items[0];
  item.status = 'returned';
  assert.equal(context.store.activeItems().some(x => x.id === item.id), false);
});

test('submission has the requested root-level HTML, CSS and JS entry files', async () => {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /href=\"style\.css\"/);
  assert.match(html, /src=\"script\.js\"/);
  await readFile(path.join(root, 'style.css'), 'utf8');
  await readFile(path.join(root, 'script.js'), 'utf8');
});

test('all JavaScript application files parse successfully', async () => {
  for (const file of ['script.js','js/app.js','js/storage.js','js/matching.js','sw.js','server.mjs']) {
    const source = await readFile(path.join(root, file), 'utf8');
    if (file.endsWith('.mjs')) execFileSync(process.execPath, ['--check', path.join(root,file)]);
    else new vm.Script(source, { filename: file });
  }
});

test('local application server serves app shell, styles, scripts and manifest', async t => {
  const port = 4300 + Math.floor(Math.random() * 500);
  const child = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  t.after(() => child.kill('SIGTERM'));
  let ready = false;
  for (let i=0; i<30; i++) {
    try { await new Promise((resolve,reject) => { const req=http.get(`http://127.0.0.1:${port}/`,res=>{res.resume();res.statusCode===200?resolve():reject(new Error('HTTP '+res.statusCode))});req.on('error',reject); }); ready=true; break; }
    catch { await new Promise(r=>setTimeout(r,100)); }
  }
  assert.equal(ready, true, 'server should start');
  for (const url of ['/', '/style.css', '/script.js', '/js/app.js', '/js/storage.js', '/js/matching.js', '/manifest.webmanifest', '/sw.js']) {
    const status = await new Promise((resolve,reject)=>http.get(`http://127.0.0.1:${port}${url}`,res=>{res.resume();resolve(res.statusCode)}).on('error',reject));
    assert.equal(status, 200, `${url} should return HTTP 200`);
  }
});
