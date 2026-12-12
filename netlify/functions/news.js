/* Netlify Function CORS proxy for MERROR live Google Apps Script news feed */
const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzUlDCd7YouAUnm92plKE-NhTtp_iUCPD3S_MAwn5O-nfiZNtoyUPqkH0bChXZlALX5/exec';

exports.handler = async function () {
  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      redirect: 'follow',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) {
      return {
        statusCode: res.status,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({ error: 'Upstream news endpoint returned ' + res.status })
      };
    }
    const text = await res.text();
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=120'
      },
      body: text
    };
  } catch (err) {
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
