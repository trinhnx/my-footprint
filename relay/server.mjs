/**
 * TraceClean optional local relay (ZERO-LOG).
 *
 * Purpose: perform checks that browsers can't do due to CORS/rate limits,
 * while keeping identifiers in-memory only. Nothing is written to disk.
 *
 * Run: node relay/server.mjs
 * Then select "Local Relay" mode in the UI.
 */
import http from 'node:http';
import { PLATFORMS } from '../data/platforms.mjs';

const PORT = Number(process.env.PORT || 8787);

function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8') || '{}';
  return JSON.parse(raw);
}

async function gravatarCheck(email) {
  const { createHash } = await import('node:crypto');
  const hash = createHash('md5').update(String(email).trim().toLowerCase()).digest('hex');
  const url = `https://en.gravatar.com/${hash}.json`;
  try {
    const r = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (r.status === 200) {
      const data = await r.json().catch(() => null);
      const entry = data && data.entry && data.entry[0];
      return { status: 'found', evidence: { kind: 'gravatar', profile: entry?.profileUrl || `https://gravatar.com/${hash}`, displayName: entry?.displayName || null } };
    }
    if (r.status === 404) return { status: 'not_found', evidence: null };
    return { status: 'inconclusive', evidence: { reason: `HTTP ${r.status}` } };
  } catch (e) {
    return { status: 'inconclusive', evidence: { reason: 'network_error' } };
  }
}

async function githubCheck(email) {
  const q = encodeURIComponent(String(email).trim());
  const url = `https://api.github.com/search/users?q=${q}+in:email`;
  try {
    const r = await fetch(url, { headers: { 'Accept': 'application/vnd.github+json', 'User-Agent': 'traceclean-local-relay' } });
    if (r.status === 200) {
      const data = await r.json().catch(() => null);
      if (data && data.total_count > 0) {
        const user = (data.items && data.items[0]) || null;
        return { status: 'found', evidence: { kind: 'github', login: user?.login || null, profile: user?.html_url || null, total: data.total_count } };
      }
      return { status: 'not_found', evidence: { kind: 'github', total: 0 } };
    }
    if (r.status === 403 || r.status === 429) return { status: 'rate_limited', evidence: { reason: `HTTP ${r.status}` } };
    return { status: 'inconclusive', evidence: { reason: `HTTP ${r.status}` } };
  } catch (e) {
    return { status: 'inconclusive', evidence: { reason: 'network_error' } };
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, { ok: true, platforms: PLATFORMS.length, zeroLog: true });

  if (req.method === 'POST' && req.url === '/api/check') {
    let body;
    try { body = await readJson(req); } catch { return send(res, 400, { error: 'invalid_json' }); }
    const { platformId, identifier } = body || {};
    const platform = PLATFORMS.find(p => p.id === platformId);
    if (!platform) return send(res, 404, { error: 'unknown_platform' });
    if (typeof identifier !== 'string' || !identifier.trim()) return send(res, 400, { error: 'missing_identifier' });

    // Only handle checks we can do honestly. Everything else stays manual/inconclusive.
    // (No identifier is logged.)
    if (platform.check?.type === 'gravatar') return send(res, 200, await gravatarCheck(identifier));
    if (platform.check?.type === 'github_email') return send(res, 200, await githubCheck(identifier));

    return send(res, 200, { status: 'manual', evidence: { reason: 'no_relay_check_implemented' } });
  }

  return send(res, 404, { error: 'not_found' });
});

server.listen(PORT, () => {
  console.log(`TraceClean relay (zero-log) listening on http://localhost:${PORT}`);
});
