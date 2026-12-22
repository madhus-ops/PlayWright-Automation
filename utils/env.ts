import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and fill it in.`,
    );
  }
  return value;
}

export const CLIENT_AUTH_FILE = 'playwright/.auth/client.json';

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://rahulshettyacademy.com',
  legacyBaseUrl: process.env.LEGACY_BASE_URL ?? 'https://legacy.rahulshettyacademy.com',
  browsers: (process.env.BROWSERS ?? 'chromium').split(',').map((b) => b.trim()),
  // Credentials are read lazily so that config loading never fails without them.
  get practiceUser() {
    return { username: required('PRACTICE_USERNAME'), password: required('PRACTICE_PASSWORD') };
  },
  get clientUser() {
    return { email: required('CLIENT_EMAIL'), password: required('CLIENT_PASSWORD') };
  },
};
