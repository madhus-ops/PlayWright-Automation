import { test as setup } from '@playwright/test';
import { CLIENT_AUTH_FILE } from '../../utils/env';
import { loginViaApi } from '../../utils/api';

// Logs in once through the API and stores the session so UI tests skip the login screen.
setup('authenticate client app user', async ({ page, request }) => {
  const token = await loginViaApi(request);

  await page.goto('/client/', { waitUntil: 'domcontentloaded' });
  await page.evaluate((value) => window.localStorage.setItem('token', value), token);
  await page.context().storageState({ path: CLIENT_AUTH_FILE });
});
