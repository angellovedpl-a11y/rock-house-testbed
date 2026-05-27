import crypto from 'crypto';

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  return crypto.createHash('sha256').update(password).digest('hex') === hash;
}

export function generateResetToken(): string {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

export function generateSessionId(): string {
  return 'sess_' + Math.random().toString(36).slice(2, 15);
}

export function generateOTP(): string {
  return String(Math.floor(Math.random() * 1000000)).padStart(6, '0');
}
