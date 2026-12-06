const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const OAuthCode = require('../models/OAuthCode');
const { authLimiter } = require('../middleware/security');

const router = express.Router();
const OAUTH_API_BASE_URL = (process.env.OAUTH_API_BASE_URL || `http://localhost:${process.env.PORT || 5000}/api`).replace(/\/+$/, '');
const OAUTH_FRONTEND_URL = process.env.OAUTH_FRONTEND_URL || 'http://localhost:8080';
const STATE_MAX_AGE_MS = 10 * 60 * 1000;
const CODE_MAX_AGE_MS = 2 * 60 * 1000;

const getFacebookGraphVersion = () => (/^v\d+\.\d+$/.test(process.env.FACEBOOK_GRAPH_API_VERSION || '')
  ? process.env.FACEBOOK_GRAPH_API_VERSION
  : 'v23.0');

const getProviderConfig = (provider) => {
  const callbackUrl = `${OAUTH_API_BASE_URL}/auth/${provider}/callback`;
  if (provider === 'google') {
    return {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackUrl
    };
  }

  return {
    clientId: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_APP_SECRET,
    callbackUrl
  };
};

const redirectToLogin = (res, error, code) => {
  const loginUrl = new URL('/login', OAUTH_FRONTEND_URL);
  if (error) loginUrl.searchParams.set('oauth_error', error);
  if (code) loginUrl.searchParams.set('oauth_code', code);
  return res.redirect(loginUrl.toString());
};

const createState = (provider) => {
  const secret = process.env.OAUTH_STATE_SECRET;
  if (!secret) return null;

  const payload = Buffer.from(JSON.stringify({
    provider,
    nonce: crypto.randomBytes(32).toString('hex'),
    issuedAt: Date.now()
  })).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
};

const isValidState = (state, provider) => {
  if (typeof state !== 'string') return false;
  const [payload, signature, extra] = state.split('.');
  const secret = process.env.OAUTH_STATE_SECRET;
  if (!payload || !signature || extra || !secret) return false;

  const expected = crypto.createHmac('sha256', secret).update(payload).digest();
  let actual;
  try {
    actual = Buffer.from(signature, 'base64url');
  } catch {
    return false;
  }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return decoded.provider === provider
      && typeof decoded.nonce === 'string'
      && Number.isFinite(decoded.issuedAt)
      && Date.now() - decoded.issuedAt <= STATE_MAX_AGE_MS
      && decoded.issuedAt <= Date.now() + 30_000;
  } catch {
    return false;
  }
};

const fetchJson = async (url, options = {}) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data) throw new Error('OAuth provider request failed');
    return data;
  } finally {
    clearTimeout(timeout);
  }
};

const getGoogleProfile = async (code, config) => {
  const tokenData = await fetchJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: config.callbackUrl,
      grant_type: 'authorization_code'
    })
  });
  if (typeof tokenData.access_token !== 'string') throw new Error('Google access token missing');

  const profile = await fetchJson('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` }
  });
  if (typeof profile.sub !== 'string' || typeof profile.email !== 'string' || profile.email_verified !== true) {
    throw new Error('Google account does not provide a verified email');
  }
  return { id: profile.sub, email: profile.email, name: profile.name };
};

const getFacebookProfile = async (code, config) => {
  const graphVersion = getFacebookGraphVersion();
  const tokenUrl = new URL(`https://graph.facebook.com/${graphVersion}/oauth/access_token`);
  tokenUrl.search = new URLSearchParams({
    client_id: config.clientId,
    client_secret: config.clientSecret,
    redirect_uri: config.callbackUrl,
    code
  }).toString();
  const tokenData = await fetchJson(tokenUrl);
  if (typeof tokenData.access_token !== 'string') throw new Error('Facebook access token missing');

  const appSecretProof = crypto.createHmac('sha256', config.clientSecret)
    .update(tokenData.access_token)
    .digest('hex');
  const profileUrl = new URL(`https://graph.facebook.com/${graphVersion}/me`);
  profileUrl.search = new URLSearchParams({ fields: 'id,name,email', appsecret_proof: appSecretProof }).toString();
  const profile = await fetchJson(profileUrl, {
    headers: { Authorization: `Bearer ${tokenData.access_token}` }
  });
  if (typeof profile.id !== 'string' || typeof profile.email !== 'string') {
    throw new Error('Facebook account does not provide an email');
  }
  return { id: profile.id, email: profile.email, name: profile.name };
};

const findOrCreateUser = async (provider, profile) => {
  const providerField = `${provider}Id`;
  const providerMatch = await User.findOne({ [providerField]: profile.id });
  if (providerMatch) return providerMatch;

  const email = profile.email.trim().toLowerCase();
  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    const error = new Error('An account already exists for this email. Sign in with that account first.');
    error.code = 'ACCOUNT_CONFLICT';
    throw error;
  }

  const user = new User({
    name: (profile.name || email.split('@')[0]).trim().slice(0, 50),
    email,
    password: crypto.randomBytes(48).toString('base64url'),
    [providerField]: profile.id
  });

  try {
    await user.save();
    return user;
  } catch (error) {
    if (error.code === 11000) {
      const concurrentProviderMatch = await User.findOne({ [providerField]: profile.id });
      if (concurrentProviderMatch) return concurrentProviderMatch;
      const conflict = new Error('An account already exists for this email. Sign in with that account first.');
      conflict.code = 'ACCOUNT_CONFLICT';
      throw conflict;
    }
    throw error;
  }
};

const createExchangeCode = async (userId) => {
  const code = crypto.randomBytes(32).toString('hex');
  const codeHash = crypto.createHash('sha256').update(code).digest('hex');
  await OAuthCode.create({
    codeHash,
    userId,
    expiresAt: new Date(Date.now() + CODE_MAX_AGE_MS)
  });
  return code;
};

const startOAuth = (provider) => (req, res) => {
  const config = getProviderConfig(provider);
  if (!config.clientId || !config.clientSecret || !process.env.JWT_SECRET || !process.env.OAUTH_STATE_SECRET) {
    return redirectToLogin(res, 'not_configured');
  }

  const state = createState(provider);
  if (!state) return redirectToLogin(res, 'not_configured');

  const authUrl = provider === 'google'
    ? new URL('https://accounts.google.com/o/oauth2/v2/auth')
    : new URL(`https://www.facebook.com/${getFacebookGraphVersion()}/dialog/oauth`);
  authUrl.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.callbackUrl,
    response_type: 'code',
    scope: provider === 'google' ? 'openid email profile' : 'email,public_profile',
    state,
    ...(provider === 'google' ? { prompt: 'select_account' } : {})
  }).toString();
  return res.redirect(authUrl.toString());
};

const finishOAuth = (provider) => async (req, res) => {
  if (req.query.error) return redirectToLogin(res, 'cancelled');
  if (!isValidState(req.query.state, provider)) return redirectToLogin(res, 'invalid_state');

  const config = getProviderConfig(provider);
  if (!config.clientId || !config.clientSecret || typeof req.query.code !== 'string') {
    return redirectToLogin(res, 'failed');
  }

  try {
    const profile = provider === 'google'
      ? await getGoogleProfile(req.query.code, config)
      : await getFacebookProfile(req.query.code, config);
    const user = await findOrCreateUser(provider, profile);
    return redirectToLogin(res, null, await createExchangeCode(user._id));
  } catch (error) {
    if (error.code === 'ACCOUNT_CONFLICT') return redirectToLogin(res, 'account_conflict');
    console.error(`${provider} OAuth callback failed:`, error.message);
    return redirectToLogin(res, 'failed');
  }
};

router.get('/google', startOAuth('google'));
router.get('/google/callback', finishOAuth('google'));
router.get('/facebook', startOAuth('facebook'));
router.get('/facebook/callback', finishOAuth('facebook'));

router.post('/oauth/exchange', authLimiter, async (req, res) => {
  const code = typeof req.body?.code === 'string' ? req.body.code : '';
  if (!/^[a-f0-9]{64}$/.test(code)) {
    return res.status(400).json({ success: false, message: 'Invalid sign-in code' });
  }

  try {
    const codeHash = crypto.createHash('sha256').update(code).digest('hex');
    const entry = await OAuthCode.findOneAndDelete({ codeHash });
    if (!entry || entry.expiresAt.getTime() <= Date.now()) {
      return res.status(401).json({ success: false, message: 'Sign-in code expired. Please try again.' });
    }

    const user = await User.findById(entry.userId);
    if (!user) return res.status(401).json({ success: false, message: 'Account no longer exists' });
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not configured');

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    });
    return res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role || 'user' }
    });
  } catch (error) {
    console.error('OAuth code exchange failed:', error.message);
    return res.status(500).json({ success: false, message: 'Could not complete sign-in' });
  }
});

module.exports = router;