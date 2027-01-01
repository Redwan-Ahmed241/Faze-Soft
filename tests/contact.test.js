// Run with: node --test "tests/*.test.js"
// Nothing here sends real email: fetch is always replaced by a fake.
const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');

const FILE = require.resolve('../api/contact.js');
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const realFetch = global.fetch;
const realError = console.error;
const realKey = process.env.RESEND_API_KEY;

let handler;
let sent;
let logged;

beforeEach(() => {
  delete require.cache[FILE]; // fresh rate-limit memory for every test
  handler = require(FILE);
  sent = [];
  logged = [];
  process.env.RESEND_API_KEY = 'test-key';
  console.error = (...args) => logged.push(args.join(' '));
  global.fetch = async (url, options) => {
    sent.push({ url, options, body: JSON.parse(options.body) });
    return { ok: true, status: 200, json: async () => ({ id: 'email-1' }) };
  };
});

afterEach(() => {
  global.fetch = realFetch;
  console.error = realError;
  if (realKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = realKey;
});

const valid = { Name: 'Rahim', Email: 'rahim@example.com', Message: 'Hello', formKind: 'contact' };

async function post(body = valid, { ip = '203.0.113.1', method = 'POST', headers, req } = {}) {
  const res = {
    headers: {},
    setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
    status(code) { this.code = code; return this; },
    json(data) { this.data = data; return this; }
  };
  await handler(req || { method, body, headers: headers || { 'x-real-ip': ip } }, res);
  return res;
}

test('a valid enquiry is sent and can be replied to', async () => {
  const res = await post();
  assert.equal(res.code, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].body.reply_to, 'rahim@example.com');
});

test('all four form kinds still work', async () => {
  for (const formKind of ['contact', 'booking', 'trial', 'newsletter']) {
    assert.equal((await post({ Email: 'a@example.com', formKind })).code, 200);
  }
  assert.equal(sent.length, 4);
});

test('the sixth message from one visitor in the window is refused', async () => {
  for (let i = 0; i < LIMIT; i++) assert.equal((await post()).code, 200);
  const res = await post();
  assert.equal(res.code, 429);
  assert.equal(sent.length, LIMIT);
  assert.ok(Number(res.headers['retry-after']) > 0);
  assert.ok(Number(res.headers['retry-after']) <= WINDOW_MS / 1000);
  assert.match(res.data.error, /too many/i);
});

test('messages sent at the same moment cannot slip past the limit', async () => {
  const codes = (await Promise.all(Array.from({ length: 20 }, () => post()))).map((r) => r.code);
  assert.equal(codes.filter((c) => c === 200).length, LIMIT);
  assert.equal(sent.length, LIMIT);
});

test('one visitor reaching the limit does not block another', async () => {
  for (let i = 0; i <= LIMIT; i++) await post();
  assert.equal((await post(valid, { ip: '203.0.113.2' })).code, 200);
});

test('the visitor can send again after the window', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_800_000_000_000 });
  for (let i = 0; i < LIMIT; i++) await post();
  assert.equal((await post()).code, 429);
  t.mock.timers.tick(WINDOW_MS + 1);
  assert.equal((await post()).code, 200);
});

test('typing mistakes do not use up the limit', async () => {
  for (let i = 0; i < LIMIT * 2; i++) assert.equal((await post({ ...valid, Email: 'nope' })).code, 400);
  assert.equal((await post()).code, 200);
});

test('a fake x-forwarded-for does not get around the limit', async () => {
  let last;
  for (let i = 0; i <= LIMIT; i++) {
    last = await post(valid, { headers: { 'x-real-ip': '203.0.113.9', 'x-forwarded-for': `198.51.100.${i}` } });
  }
  assert.equal(last.code, 429);
});

test('requests without any address share one limit', async () => {
  let last;
  for (let i = 0; i <= LIMIT; i++) last = await post(valid, { headers: {} });
  assert.equal(last.code, 429);
});

test('a missing API key is logged but never named to the visitor', async () => {
  delete process.env.RESEND_API_KEY;
  const res = await post();
  assert.equal(res.code, 500);
  assert.doesNotMatch(JSON.stringify(res.data), /RESEND|key|vercel|environment/i);
  assert.match(logged.join('\n'), /RESEND_API_KEY/);
});

test('a Resend error is logged but hidden from the visitor', async () => {
  global.fetch = async () => ({ ok: false, status: 403, json: async () => ({ message: 'secret detail for owner@example.com' }) });
  const res = await post();
  assert.equal(res.code, 502);
  assert.doesNotMatch(JSON.stringify(res.data), /resend|secret detail|owner@|403/i);
  assert.match(logged.join('\n'), /403.*secret detail/);
});

test('a network failure is hidden from the visitor', async () => {
  global.fetch = async () => { throw new Error('getaddrinfo ENOTFOUND api.resend.com'); };
  const res = await post();
  assert.equal(res.code, 502);
  assert.doesNotMatch(JSON.stringify(res.data), /ENOTFOUND|resend/i);
  assert.match(logged.join('\n'), /ENOTFOUND/);
});

test('the call to Resend has a time limit', async () => {
  await post();
  assert.ok(sent[0].options.signal instanceof AbortSignal);
});

test('broken JSON gets a 400, as text or from the Vercel body parser', async () => {
  assert.equal((await post('{oops')).code, 400);
  const req = { method: 'POST', headers: {}, get body() { throw new Error('Invalid JSON'); } };
  assert.equal((await post(null, { req })).code, 400);
});

test('fields that are not text are refused without a crash', async () => {
  for (const Email of [{ a: 1 }, ['x@example.com'], 42, true]) {
    assert.equal((await post({ ...valid, Email })).code, 400);
  }
  assert.equal((await post({ ...valid, formKind: { a: 1 } })).code, 200);
  assert.equal(sent.length, 1);
});

test('the honeypot still drops bots quietly', async () => {
  const res = await post({ ...valid, _honey: 'bot' });
  assert.equal(res.code, 200);
  assert.equal(sent.length, 0);
});

test('only POST is accepted', async () => {
  assert.equal((await post(valid, { method: 'GET' })).code, 405);
});
