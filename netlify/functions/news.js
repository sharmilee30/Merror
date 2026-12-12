/* Netlify Function CORS proxy & warm cache for MERROR live Google Apps Script news feed */
const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzUlDCd7YouAUnm92plKE-NhTtp_iUCPD3S_MAwn5O-nfiZNtoyUPqkH0bChXZlALX5/exec';

const MEM_TTL_MS = 2 * 60 * 1000; // 2 minutes fresh
let memCache = { body: null, ts: 0 };
let inflight = null;

async function refreshUpstream() {
  if (inflight) return inflight;
  inflight = (async () => {
    const res = await fetch(APPS_SCRIPT_URL, {
      redirect: 'follow',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error('Upstream news endpoint returned ' + res.status);
    const text = await res.text();
    memCache = { body: text, ts: Date.now() };
    return text;
  })().finally(() => {
    inflight = null;
  });
  return inflight;
}

exports.handler = async function (event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'public, max-age=120, s-maxage=300, stale-while-revalidate=1800'
  };

  const force = event?.queryStringParameters?.fresh === '1';
  const age = Date.now() - memCache.ts;

  if (!force && memCache.body && age < MEM_TTL_MS) {
    return { statusCode: 200, headers, body: memCache.body };
  }

  // Serve stale immediately from warm lambda while refreshing in background when within 30 min
  if (!force && memCache.body && age < 30 * 60 * 1000) {
    refreshUpstream().catch(() => {});
    return { statusCode: 200, headers, body: memCache.body };
  }

  try {
    const text = await refreshUpstream();
    return { statusCode: 200, headers, body: text };
  } catch (err) {
    if (memCache.body) {
      return { statusCode: 200, headers, body: memCache.body };
    }
    return {
      statusCode: 502,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({ error: 'Failed to reach news endpoint' })
    };
  }
};
