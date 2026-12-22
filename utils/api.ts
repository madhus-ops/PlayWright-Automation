import { expect, type APIRequestContext } from '@playwright/test';
import { clientUser } from './testData';

/** Logs into the client app through its REST API and returns the auth token. */
export async function loginViaApi(request: APIRequestContext): Promise<string> {
  const response = await request.post('/api/ecom/auth/login', {
    data: { userEmail: clientUser.email, userPassword: clientUser.password },
  });
  expect(response.ok(), 'API login should succeed').toBeTruthy();

  const body = await response.json();
  expect(body.token, 'API login should return a token').toBeTruthy();
  return body.token as string;
}
