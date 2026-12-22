import { expect, test } from '@playwright/test';
import { clientUser } from '../../utils/testData';

test.describe('Client app API: auth', { tag: ['@api', '@smoke'] }, () => {
  test('login returns a token for valid credentials', async ({ request }) => {
    const response = await request.post('/api/ecom/auth/login', {
      data: { userEmail: clientUser.email, userPassword: clientUser.password },
    });

    expect(response.status()).toBe(200);
    expect((await response.json()).token).toBeTruthy();
  });

  test('login is rejected for invalid credentials', async ({ request }) => {
    const response = await request.post('/api/ecom/auth/login', {
      data: { userEmail: clientUser.email, userPassword: 'wrong-password' },
    });

    expect(response.ok()).toBeFalsy();
  });
});
