import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { applyMessages } from './lib/tennis.js';

try { process.loadEnvFile(); } catch {}
const { ORBISTATS_BASE_URL: base, ORBISTATS_KEY: key, PORT = 3000 } = process.env;
const demo = !base || !key, store = new Map();
let cursor = 0, error = null;

async function poll() {
  let full = false;
  try {
    const res = await fetch(`${base}/api/customer/provider-data?dataTypes=Livescore&limit=1000&since=${cursor}`,
      { headers: { 'X-Customer-Key': key }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Feed returned HTTP ${res.status}`);
    const body = await res.json();
    applyMessages(store, body.messages);
    cursor = body.cursor ?? cursor;
    full = body.messages?.length === 1000;
    error = null;
  } catch (e) { error = e.message; }
  setTimeout(poll, full ? 0 : error ? 15000 : 5000);
}
if (demo) applyMessages(store, JSON.parse(await readFile(new URL('./sample-data/tennis.json', import.meta.url))).messages);
else poll();

http.createServer(async (req, res) => {
  if (req.url === '/api/matches') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    return res.end(JSON.stringify({ demo, error, matches: [...store.values()] }));
  }
  if (req.url !== '/') return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(new URL('./public/index.html', import.meta.url)));
}).listen(PORT, () => console.log(`http://localhost:${PORT} ${demo ? '(demo)' : '(live)'}`));
