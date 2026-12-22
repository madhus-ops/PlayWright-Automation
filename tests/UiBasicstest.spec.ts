import { expect, test } from '@playwright/test';
import { DocumentsPage } from '../pages/DocumentsPage';
import { PracticeLoginPage } from '../pages/PracticeLoginPage';
import { invalidPracticeUser, practiceUser } from '../utils/testData';

test.describe('Practice login page', { tag: '@regression' }, () => {
  test('validates login and displays products', async ({ page, context }) => {
    const loginPage = new PracticeLoginPage(page, context);

    await loginPage.goto();
    await expect(page).toHaveTitle(/Login/i);

    await loginPage.login(invalidPracticeUser.username, invalidPracticeUser.password);
    await loginPage.expectIncorrectLogin();

    await loginPage.loginAsShopper(practiceUser.username, practiceUser.password);
    expect((await loginPage.getProductTitles()).length).toBeGreaterThan(0);
  });
});

test('UI controls', { tag: '@regression' }, async ({ page }) => {
  const loginPage = new PracticeLoginPage(page);

  await loginPage.goto();
  await loginPage.selectConsultantRole();
  await loginPage.selectUserType(1);
  await loginPage.acceptAndClearTerms();
  await loginPage.expectDocumentLinkBlinking();
});

test('Child window handled', { tag: '@regression' }, async ({ page, context }) => {
  const loginPage = new PracticeLoginPage(page, context);

  await loginPage.goto();
  const documentPage = new DocumentsPage(await loginPage.openDocumentsPage());
  const domain = await documentPage.getSuggestedEmailDomain();

  await loginPage.fillUsername(domain);
  await loginPage.expectUsername(domain);
});
