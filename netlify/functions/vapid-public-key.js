// GET /.netlify/functions/vapid-public-key
// Gives the browser the public half of the push key.
const { getVapidKeys } = require('./lib/vapid');

exports.handler = async () => {
  let publicKey = '';
  try {
    ({ publicKey } = await getVapidKeys());
  } catch (err) {
    console.error('vapid-public-key error:', err);
  }
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify({ ok: Boolean(publicKey), publicKey })
  };
};
