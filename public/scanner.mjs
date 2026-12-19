import { PLATFORMS } from '../data/platforms.mjs';

export { PLATFORMS };

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  // basic E.164-ish: + and 8-15 digits
  return /^\+?[0-9\s().-]{8,20}$/.test(phone) && (phone.replace(/\D/g, '').length >= 8);
}

// Minimal MD5 (for Gravatar). Small, self-contained implementation.
function md5(input) {
  function cmn(q, a, b, x, s, t) { a = (a + q + x + t) | 0; return (((a << s) | (a >>> (32 - s))) + b) | 0; }
  function ff(a,b,c,d,x,s,t){ return cmn((b & c) | ((~b) & d), a,b,x,s,t); }
  function gg(a,b,c,d,x,s,t){ return cmn((b & d) | (c & (~d)), a,b,x,s,t); }
  function hh(a,b,c,d,x,s,t){ return cmn(b ^ c ^ d, a,b,x,s,t); }
  function ii(a,b,c,d,x,s,t){ return cmn(c ^ (b | (~d)), a,b,x,s,t); }
  function md5cycle(x, k) {
    let [a,b,c,d] = x;
    a=ff(a,b,c,d,k[0],7,-680876936); d=ff(d,a,b,c,k[1],12,-389564586); c=ff(c,d,a,b,k[2],17,606105819); b=ff(b,c,d,a,k[3],22,-1044525330);
    a=ff(a,b,c,d,k[4],7,-176418897); d=ff(d,a,b,c,k[5],12,1200080426); c=ff(c,d,a,b,k[6],17,-1473231341); b=ff(b,c,d,a,k[7],22,-45705983);
    a=ff(a,b,c,d,k[8],7,1770035416); d=ff(d,a,b,c,k[9],12,-1958414417); c=ff(c,d,a,b,k[10],17,-42063); b=ff(b,c,d,a,k[11],22,-1990404162);
    a=ff(a,b,c,d,k[12],7,1804603682); d=ff(d,a,b,c,k[13],12,-40341101); c=ff(c,d,a,b,k[14],17,-1502002290); b=ff(b,c,d,a,k[15],22,1236535329);
    a=gg(a,b,c,d,k[1],5,-165796510); d=gg(d,a,b,c,k[6],9,-1069501632); c=gg(c,d,a,b,k[11],14,643717713); b=gg(b,c,d,a,k[0],20,-373897302);
    a=gg(a,b,c,d,k[5],5,-701558691); d=gg(d,a,b,c,k[10],9,38016083); c=gg(c,d,a,b,k[15],14,-660478335); b=gg(b,c,d,a,k[4],20,-405537848);
    a=gg(a,b,c,d,k[9],5,568446438); d=gg(d,a,b,c,k[14],9,-1019803690); c=gg(c,d,a,b,k[3],14,-187363961); b=gg(b,c,d,a,k[8],20,1163531501);
    a=gg(a,b,c,d,k[13],5,-1444681467); d=gg(d,a,b,c,k[2],9,-51403784); c=gg(c,d,a,b,k[7],14,1735328473); b=gg(b,c,d,a,k[12],20,-1926607734);
    a=hh(a,b,c,d,k[5],4,-378558); d=hh(d,a,b,c,k[8],11,-2022574463); c=hh(c,d,a,b,k[11],16,1839030562); b=hh(b,c,d,a,k[14],23,-35309556);
    a=hh(a,b,c,d,k[1],4,-1530992060); d=hh(d,a,b,c,k[4],11,1272893353); c=hh(c,d,a,b,k[7],16,-155497632); b=hh(b,c,d,a,k[10],23,-1094730640);
    a=hh(a,b,c,d,k[13],4,681279174); d=hh(d,a,b,c,k[0],11,-358537222); c=hh(c,d,a,b,k[3],16,-722521979); b=hh(b,c,d,a,k[6],23,76029189);
    a=hh(a,b,c,d,k[9],4,-640364487); d=hh(d,a,b,c,k[12],11,-421815835); c=hh(c,d,a,b,k[15],16,530742520); b=hh(b,c,d,a,k[2],23,-995338651);
    a=ii(a,b,c,d,k[0],6,-198630844); d=ii(d,a,b,c,k[7],10,1126891415); c=ii(c,d,a,b,k[14],15,-1416354905); b=ii(b,c,d,a,k[5],21,-57434055);
    a=ii(a,b,c,d,k[12],6,1700485571); d=ii(d,a,b,c,k[3],10,-1894986606); c=ii(c,d,a,b,k[10],15,-1051523); b=ii(b,c,d,a,k[1],21,-2054922799);
    a=ii(a,b,c,d,k[8],6,1873313359); d=ii(d,a,b,c,k[15],10,-30611744); c=ii(c,d,a,b,k[6],15,-1560198380); b=ii(b,c,d,a,k[13],21,1309151649);
    a=ii(a,b,c,d,k[4],6,-145523070); d=ii(d,a,b,c,k[11],10,-1120210379); c=ii(c,d,a,b,k[2],15,718787259); b=ii(b,c,d,a,k[9],21,-343485551);
    x[0]=(x[0]+a)|0; x[1]=(x[1]+b)|0; x[2]=(x[2]+c)|0; x[3]=(x[3]+d)|0;
  }
  function md51(s) {
    const n = s.length;
    let state = [1732584193, -271733879, -1732584194, 271733878];
    let i;
    for (i=64; i<=n; i+=64) {
      const blk=[]; for(let j=0;j<16;j++){ const o=i-64+j*4; blk[j]=s.charCodeAt(o)|(s.charCodeAt(o+1)<<8)|(s.charCodeAt(o+2)<<16)|(s.charCodeAt(o+3)<<24); }
      md5cycle(state, blk);
    }
    const tail=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    const rem = n % 64;
    for (let j=0;j<rem;j++) tail[j>>2] |= s.charCodeAt(i-64+j) << ((j%4)*8);
    tail[rem>>2] |= 0x80 << ((rem%4)*8);
    if (rem > 55) { md5cycle(state, tail); for(let j=0;j<16;j++) tail[j]=0; }
    tail[14] = n*8; md5cycle(state, tail);
    return state;
  }
  function rhex(n){ const s='0123456789abcdef'; let out=''; for(let j=0;j<4;j++) out += s.charAt((n>>(j*8+4))&0x0f)+s.charAt((n>>(j*8))&0x0f); return out; }
  return md51(input).map(rhex).join('');
}

async function checkGravatar(email, signal) {
  const hash = md5(normalizeEmail(email));
  const url = `https://en.gravatar.com/${hash}.json`;
  try {
    const res = await fetch(url, { signal, headers: { 'Accept': 'application/json' } });
    if (res.status === 200) {
      const data = await res.json().catch(() => null);
      const entry = data && data.entry && data.entry[0];
      return {
        status: 'found',
        evidence: entry ? { kind: 'gravatar', profile: entry.profileUrl || `https://gravatar.com/${hash}`, displayName: entry.displayName || null } : { kind: 'gravatar', profile: `https://gravatar.com/${hash}` }
      };
    }
    if (res.status === 404) return { status: 'not_found', evidence: null };
    return { status: 'inconclusive', evidence: { reason: `HTTP ${res.status}` } };
  } catch (err) {
    if (err && err.name === 'AbortError') throw err;
    return { status: 'inconclusive', evidence: { reason: 'network_or_cors' } };
  }
}

async function checkGitHubEmail(email, signal) {
  // Public search API. Works CORS-side but rate-limited unauthenticated (10/min).
  // A 200 with total_count > 0 is a positive signal for a public email.
  const q = encodeURIComponent(String(email).trim());
  const url = `https://api.github.com/search/users?q=${q}+in:email`;
  try {
    const res = await fetch(url, { signal, headers: { 'Accept': 'application/vnd.github+json' } });
    if (res.status === 200) {
      const data = await res.json().catch(() => null);
      if (data && typeof data.total_count === 'number' && data.total_count > 0) {
        const user = (data.items && data.items[0]) || null;
        return { status: 'found', evidence: { kind: 'github', login: user ? user.login : null, profile: user ? user.html_url : null, total: data.total_count } };
      }
      return { status: 'not_found', evidence: { kind: 'github', total: 0 } };
    }
    if (res.status === 403 || res.status === 429) return { status: 'rate_limited', evidence: { reason: `HTTP ${res.status}` } };
    return { status: 'inconclusive', evidence: { reason: `HTTP ${res.status}` } };
  } catch (err) {
    if (err && err.name === 'AbortError') throw err;
    return { status: 'inconclusive', evidence: { reason: 'network_or_cors' } };
  }
}

async function checkViaRelay(platform, identifier, mode, relayUrl, signal) {
  const url = (relayUrl || 'http://localhost:8787').replace(/\/$/, '') + '/api/check';
  try {
    const res = await fetch(url, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ platformId: platform.id, identifier, mode })
    });
    if (!res.ok) return { status: 'inconclusive', evidence: { reason: `relay_http_${res.status}` } };
    const data = await res.json().catch(() => null);
    if (!data || typeof data.status !== 'string') return { status: 'inconclusive', evidence: { reason: 'bad_relay_response' } };
    return { status: data.status, evidence: data.evidence || null };
  } catch (err) {
    if (err && err.name === 'AbortError') throw err;
    return { status: 'inconclusive', evidence: { reason: 'relay_unreachable' } };
  }
}

export async function checkPlatform(platform, { identifier, mode, relayUrl, signal }) {
  // Email-only checks for now; phone checks go to relay/manual.
  const isEmail = isValidEmail(identifier);
  const email = isEmail ? normalizeEmail(identifier) : null;

  if (platform.check && platform.check.type === 'gravatar' && email) {
    return checkGravatar(email, signal);
  }
  if (platform.check && platform.check.type === 'github_email' && email) {
    return checkGitHubEmail(email, signal);
  }
  if (mode === 'relay') {
    return checkViaRelay(platform, identifier, mode, relayUrl, signal);
  }
  // Browser/client-only mode: we cannot reliably confirm most platforms without CORS.
  // Be honest: return inconclusive/manual rather than guessing.
  return { status: 'manual', evidence: { reason: 'no_client_check' } };
}

export function validateIdentifier(identifier, mode) {
  const v = String(identifier || '').trim();
  if (!v) return { ok: false, reason: 'empty' };
  if (mode === 'email') return isValidEmail(v) ? { ok: true, value: v.toLowerCase() } : { ok: false, reason: 'invalid_email' };
  if (mode === 'phone') return isValidPhone(v) ? { ok: true, value: v } : { ok: false, reason: 'invalid_phone' };
  // auto
  if (isValidEmail(v)) return { ok: true, value: v.toLowerCase(), detected: 'email' };
  if (isValidPhone(v)) return { ok: true, value: v, detected: 'phone' };
  return { ok: false, reason: 'invalid' };
}

/**
 * Run a scan across the catalog.
 * options: { identifier, mode: 'email'|'phone', network: 'browser'|'relay', relayUrl, onProgress, signal }
 * onProgress({ index, total, platform, result, counts })
 */
export async function runScan(options) {
  const { identifier, mode, network, relayUrl, onProgress, signal, platforms } = options;
  const list = Array.isArray(platforms) && platforms.length ? platforms : PLATFORMS;
  const total = list.length;
  const results = [];
  const counts = { checked: 0, found: 0, not_found: 0, inconclusive: 0, manual: 0, rate_limited: 0, error: 0 };

  for (let i = 0; i < list.length; i++) {
    if (signal && signal.aborted) throw Object.assign(new Error('aborted'), { name: 'AbortError' });
    const platform = list[i];
    let result;
    try {
      result = await checkPlatform(platform, { identifier, mode, relayUrl, signal });
    } catch (err) {
      if (err && err.name === 'AbortError') throw err;
      result = { status: 'error', evidence: { reason: String(err && err.message || err) } };
    }
    const status = result.status || 'inconclusive';
    counts.checked += 1;
    if (counts[status] === undefined) counts.inconclusive += 1; else counts[status] += 1;

    const entry = { platformId: platform.id, status, evidence: result.evidence || null, checkedAt: new Date().toISOString() };
    results.push(entry);
    if (onProgress) onProgress({ index: i, total, platform, result: entry, counts: { ...counts } });

    // small pacing to keep UI readable and be gentle to public APIs
    await new Promise((r) => setTimeout(r, 80));
  }

  return { identifier, mode, network, total, counts, results, finishedAt: new Date().toISOString() };
}

export function summarizeResults(scan) {
  const found = scan.results.filter(r => r.status === 'found');
  const byDifficulty = { easy: 0, medium: 0, hard: 0 };
  for (const r of found) {
    const p = PLATFORMS.find(x => x.id === r.platformId);
    if (p && byDifficulty[p.difficulty] !== undefined) byDifficulty[p.difficulty] += 1;
  }
  return { totalChecked: scan.total, found: found.length, ...byDifficulty };
}
