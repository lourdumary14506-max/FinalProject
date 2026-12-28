// Signed login tokens using Node's built-in crypto
const crypto = require('crypto');

const DAY_MS = 24 * 60 * 60 * 1000;
const sign = (data, secret) => crypto.createHmac('sha256', secret).update(data).digest('base64url');

function createToken(email, secret, ttlMs = DAY_MS) {
    const data = Buffer.from(JSON.stringify({ email, exp: Date.now() + ttlMs })).toString('base64url');
    return `${data}.${sign(data, secret)}`;
}

function verifyToken(token, secret) {
    const [data, signature] = String(token || '').split('.');
    if (!data || !signature) return null;
    const expected = Buffer.from(sign(data, secret));
    const given = Buffer.from(signature);
    if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString());
    return payload.exp > Date.now() ? payload : null;
}

module.exports = { createToken, verifyToken };
