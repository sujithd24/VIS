const validator = require('validator');

const disposableDomains = new Set([
  'mailinator.com',
  '10minutemail.com',
  'guerrillamail.com',
  'tempmail.com',
]);

function validateEmail(email) {
  if (typeof email !== 'string') {
    return { ok: false, error: 'Email must be a string' };
  }

  const trimmed = email.trim();

  const isValid = validator.isEmail(trimmed, {
    allow_display_name: false,
    allow_utf8_local_part: true,
    require_tld: true,
  });

  if (!isValid) {
    return { ok: false, error: 'Invalid email format' };
  }

  const domain = trimmed.split('@')[1]?.toLowerCase();
  if (domain && disposableDomains.has(domain)) {
    return { ok: false, error: 'Disposable email domains not allowed' };
  }

  return {
    ok: true,
    email: trimmed,
    normalized: validator.normalizeEmail(trimmed, {
      gmail_remove_dots: false,
      gmail_remove_subaddress: false,
      gmail_convert_googlemaildotcom: true,
    }),
  };
}

module.exports = validateEmail;