// Thin wrapper around the web-push library. Keys come from ./vapid.js
const webpush = require('web-push');
const { getVapidKeys } = require('./vapid');

async function sendPush(subscription, payload) {
  const { publicKey, privateKey } = await getVapidKeys();
  webpush.setVapidDetails('mailto:no-reply@presentsir.me', publicKey, privateKey);
  try {
    await webpush.sendNotification(subscription, JSON.stringify(payload));
  } catch (err) {
    console.error('push: sendNotification failed:', err.statusCode || '', err.message);
    throw err;
  }
}

module.exports = { sendPush };
