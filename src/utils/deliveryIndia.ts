export interface PinDeliveryEstimate {
  valid: boolean;
  pincode: string;
  zoneLabel: string;
  estimatedDays: string;
  codAvailable: boolean;
  message: string;
}

const METRO_PREFIXES = ['110', '400', '560', '500', '600', '700', '411', '380', '302'];
const EXTENDED_PREFIXES = ['79', '18', '19', '73', '68', '74'];

export function checkIndianPincodeDelivery(rawInput: string): PinDeliveryEstimate {
  const digits = (rawInput || '').replace(/\D/g, '').trim();

  if (!/^[1-9][0-9]{5}$/.test(digits)) {
    return {
      valid: false,
      pincode: digits,
      zoneLabel: 'Invalid PIN Code',
      estimatedDays: '',
      codAvailable: false,
      message: 'Please enter a valid 6-digit Indian PIN code (for example, 560001 or 400001).',
    };
  }

  const prefix3 = digits.slice(0, 3);
  const prefix2 = digits.slice(0, 2);

  if (METRO_PREFIXES.includes(prefix3)) {
    return {
      valid: true,
      pincode: digits,
      zoneLabel: 'Metro & Tier-1 Air Hub',
      estimatedDays: '2–4 business days',
      codAvailable: true,
      message: `Estimated delivery to PIN ${digits}: 2–4 business days via Air Express once dispatch begins. Cash on Delivery & UPI supported.`,
    };
  }

  if (EXTENDED_PREFIXES.includes(prefix2)) {
    return {
      valid: true,
      pincode: digits,
      zoneLabel: 'Extended / North-East & Island Route',
      estimatedDays: '6–8 business days',
      codAvailable: true,
      message: `Estimated delivery to PIN ${digits}: 6–8 business days via priority surface & air partner routes once dispatch begins.`,
    };
  }

  return {
    valid: true,
    pincode: digits,
    zoneLabel: 'Pan-India Serviceable Zone',
    estimatedDays: '4–6 business days',
    codAvailable: true,
    message: `Estimated delivery to PIN ${digits}: 4–6 business days across India once launch dispatch opens. Cash on Delivery & UPI supported.`,
  };
}
