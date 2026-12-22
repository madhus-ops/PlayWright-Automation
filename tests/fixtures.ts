import { test as base } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ClientLoginPage } from '../pages/ClientLoginPage';
import { ClientProductDetailsPage } from '../pages/ClientProductDetailsPage';
import { ClientProductsPage } from '../pages/ClientProductsPage';
import { OrdersPage } from '../pages/OrdersPage';

type ClientFixtures = {
  clientLoginPage: ClientLoginPage;
  /** Products page, already open. Needs a signed-in session: `test.use({ storageState: CLIENT_AUTH_FILE })`. */
  productsPage: ClientProductsPage;
  productDetailsPage: ClientProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  ordersPage: OrdersPage;
};

/** Base test with the client-app page objects injected. No session is pre-loaded. */
export const test = base.extend<ClientFixtures>({
  clientLoginPage: async ({ page }, use) => use(new ClientLoginPage(page)),
  productsPage: async ({ page }, use) => {
    const productsPage = new ClientProductsPage(page);
    await productsPage.goto();
    await use(productsPage);
  },
  productDetailsPage: async ({ page }, use) => use(new ClientProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  ordersPage: async ({ page }, use) => use(new OrdersPage(page)),
});

export { expect } from '@playwright/test';
