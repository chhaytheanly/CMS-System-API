function generateRandomString(length: number): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let result = '';
  const crypto = require('crypto');
  while (result.length < length) {
    const bytes = crypto.randomBytes(length);
    for (let i = 0; i < bytes.length && result.length < length; i++) {
      const index = bytes[i] % chars.length;
      result += chars[index];
    }
  }

  return result;
}

export function generateCodeId(prefix: 'I' | 'E' | 'R'): string {
  const year = new Date().getFullYear().toString();

  const startOfYear = new Date(Number(year), 0, 1);
  const now = new Date();
  const secondsSinceYearStart = Math.floor((now.getTime() - startOfYear.getTime()) / 1000);

  const secondsMod = (secondsSinceYearStart % (36 * 36)).toString(36).padStart(2, '0');

  const randomPart = generateRandomString(7);

  return `${prefix}${year}${secondsMod}${randomPart}`;
}