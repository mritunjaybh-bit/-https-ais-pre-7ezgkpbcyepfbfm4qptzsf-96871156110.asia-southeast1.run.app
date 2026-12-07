export function validateEmailAddress(raw: string): { valid: boolean; clean: string; error?: string } {
  const clean = (raw || '').trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!clean || clean.length > 254 || !emailRegex.test(clean)) {
    return {
      valid: false,
      clean,
      error: 'Please enter a valid email address.',
    };
  }
  return { valid: true, clean };
}

export function validateIndianPhoneOptional(
  raw: string
): { valid: boolean; normalized?: string; error?: string } {
  const trimmed = (raw || '').trim();
  if (!trimmed) {
    return { valid: true, normalized: undefined };
  }

  const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');
  if (!/^\d+$/.test(digitsOnly)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210).',
    };
  }

  let tenDigits = digitsOnly;
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    tenDigits = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    tenDigits = digitsOnly.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
    };
  }

  return {
    valid: true,
    normalized: `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`,
  };
}
