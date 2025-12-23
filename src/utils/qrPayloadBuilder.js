export function buildPayload(type, value) {
  if (!value) return '';

  switch (type) {
    case 'email':
      return `mailto:${value}`;
    case 'phone':
      return `tel:${value}`;
    case 'sms':
      return `sms:${value}`;
    default:
      return value;
  }
}
