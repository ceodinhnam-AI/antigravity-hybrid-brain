'use strict';

const crypto = require('node:crypto');

const DANGEROUS_PATTERN = /<\s*script|javascript\s*:|data\s*:\s*text\/html|on(?:error|load|click)\s*=/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EVENT_ID_REGEX = /^(lead|check|check_pay)_[a-zA-Z0-9_-]{6,48}$/;

function stripControlChars(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\x00-\x1F\x7F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function stripLogInjection(value) {
  return stripControlChars(value).replace(/[\r\n]/g, ' ');
}

function normalizePhoneVN(raw) {
  const digits = String(raw || '').replace(/[^\d+]/g, '');
  let clean = digits;
  if (clean.startsWith('+84')) {
    clean = '0' + clean.slice(3);
  } else if (clean.startsWith('84') && clean.length >= 11) {
    clean = '0' + clean.slice(2);
  }
  const onlyDigits = clean.replace(/[^\d]/g, '');
  const valid = /^0[0-9]{8,10}$/.test(onlyDigits);
  const e164 = valid ? '+84' + onlyDigits.slice(1) : '';
  return { valid, local: onlyDigits, e164 };
}

function generateAccessCode() {
  return crypto.randomBytes(24).toString('base64url').slice(0, 32);
}

function sha256Lower(value) {
  const norm = String(value || '').trim().toLowerCase();
  if (!norm) return '';
  return crypto.createHash('sha256').update(norm).digest('hex');
}

function validateLeadPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' };
  }

  // Honeypot defense-in-depth
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return { ok: false, honeypot: true };
  }

  const fullName = stripControlChars(body.full_name || body.fullname || '');
  const phoneObj = normalizePhoneVN(body.phone || '');
  const email = stripControlChars(body.email || '').toLowerCase();
  const company = stripControlChars(body.company || '');
  const trainingMode = stripControlChars(body.training_mode || body.format || '');
  const notes = String(body.notes || body.note || '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
  const course = stripControlChars(body.course || 'Phát Triển Kinh Doanh Bằng A.I');
  const eventId = stripControlChars(body.event_id || '');
  const transferContent = stripControlChars(body.transfer_content || '');

  if (fullName.length < 2 || fullName.length > 100) {
    return { ok: false, error: 'Họ và tên phải từ 2 đến 100 ký tự.' };
  }
  if (!phoneObj.valid) {
    return { ok: false, error: 'Số điện thoại Việt Nam chưa đúng định dạng (9-11 chữ số).' };
  }
  if (email && (email.length > 254 || !EMAIL_REGEX.test(email))) {
    return { ok: false, error: 'Địa chỉ email chưa đúng định dạng.' };
  }
  if (company.length > 200) {
    return { ok: false, error: 'Tên doanh nghiệp quá dài (tối đa 200 ký tự).' };
  }
  if (trainingMode.length > 100) {
    return { ok: false, error: 'Hình thức đào tạo không hợp lệ.' };
  }
  if (notes.length > 2000) {
    return { ok: false, error: 'Ghi chú quá dài (tối đa 2000 ký tự).' };
  }
  if (eventId && !EVENT_ID_REGEX.test(eventId)) {
    return { ok: false, error: 'Định dạng event_id không hợp lệ.' };
  }

  const fieldsToScan = [fullName, email, company, trainingMode, notes, course, transferContent];
  for (const val of fieldsToScan) {
    if (DANGEROUS_PATTERN.test(val)) {
      return { ok: false, error: 'Nội dung chứa ký tự không được phép.' };
    }
  }

  const utm = body.utm && typeof body.utm === 'object' ? body.utm : {};
  return {
    ok: true,
    data: {
      event_id: eventId || ('lead_' + Date.now() + '_' + crypto.randomBytes(5).toString('hex')),
      access_code: stripControlChars(body.code || '') || generateAccessCode(),
      course,
      full_name: fullName,
      phone: phoneObj.local,
      phone_e164: phoneObj.e164,
      email,
      company,
      training_mode: trainingMode,
      notes,
      transfer_content: transferContent,
      source_url: stripControlChars(body.page_url || body.event_source_url || '').slice(0, 500),
      utm_source: stripControlChars(utm.utm_source || body.utm_source || '').slice(0, 120),
      utm_medium: stripControlChars(utm.utm_medium || body.utm_medium || '').slice(0, 120),
      utm_campaign: stripControlChars(utm.utm_campaign || body.utm_campaign || '').slice(0, 150),
      fbp: stripControlChars(body.fbp || '').slice(0, 120),
      fbc: stripControlChars(body.fbc || '').slice(0, 200),
      client_ip: stripControlChars(body.client_ip || body.client_ip_address || '').slice(0, 64)
    }
  };
}

function timingSafeEqualStr(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifySePayAuth(authHeader, expectedApiKey) {
  if (!expectedApiKey) return false;
  const raw = String(authHeader || '').trim();
  // Official SePay header: "Authorization: Apikey <API_KEY>" (also support Bearer for testing)
  const match = raw.match(/^(?:Apikey|Bearer)\s+(.+)$/i);
  if (!match) return false;
  return timingSafeEqualStr(match[1].trim(), expectedApiKey);
}

function signSession(username, secret, ttlSeconds = 86400) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = Buffer.from(JSON.stringify({ u: username, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySession(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!timingSafeEqualStr(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      map[k] = decodeURIComponent(v);
    }
  }
  return map;
}

function createRateLimiter({ windowMs, max }) {
  const hits = new Map();
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [k, entry] of hits.entries()) {
      if (entry.resetAt <= now) hits.delete(k);
    }
  }, Math.max(windowMs, 30000));
  if (cleanupTimer.unref) cleanupTimer.unref();

  return function checkLimit(key) {
    const now = Date.now();
    const k = String(key || 'unknown');
    let entry = hits.get(k);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(k, entry);
    }
    entry.count += 1;
    if (entry.count > max) {
      return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
    }
    return { allowed: true, remaining: max - entry.count };
  };
}

function csvCell(value) {
  let str = String(value == null ? '' : value);
  // Neutralize CSV formula injection (=, +, -, @)
  if (/^[=+\-@]/.test(str)) {
    str = "'" + str;
  }
  if (/[",\r\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function maskSecret(secret) {
  const s = String(secret || '');
  if (s.length <= 8) return '********';
  return s.slice(0, 4) + '••••••••' + s.slice(-4);
}

module.exports = {
  stripControlChars,
  stripLogInjection,
  normalizePhoneVN,
  generateAccessCode,
  sha256Lower,
  validateLeadPayload,
  timingSafeEqualStr,
  verifySePayAuth,
  signSession,
  verifySession,
  parseCookies,
  createRateLimiter,
  csvCell,
  maskSecret
};
