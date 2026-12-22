import { ClientProductsPage } from '../pages/ClientProductsPage';
import { CLIENT_AUTH_FILE } from '../utils/env';
import { clientUser, products } from '../utils/testData';
import { expect, test } from './fixtures';

test.describe('Client app: authentication', { tag: '@smoke' }, () => {
  test('signs in through the UI and signs out', async ({ clientLoginPage, page }) => {
    const productsPage = new ClientProductsPage(page);

    await clientLoginPage.goto();
    await clientLoginPage.login(clientUser.email, clientUser.password);
    await productsPage.waitForProducts();

    expect((await productsPage.getProductTitles()).length).toBeGreaterThan(0);

    await productsPage.signOut();
    await productsPage.expectSignedOut();
  });
});

test.describe('Client app: shopping', () => {
  test.use({ storageState: CLIENT_AUTH_FILE });

  test(
    'displays product details from the view button',
    { tag: '@smoke' },
    async ({ productsPage, productDetailsPage }) => {
      await productsPage.viewProduct(products.clientApp);
      await productDetailsPage.expectProductDetails(products.clientApp, products.clientAppPrice);
    },
  );

  test('returns to products after continue shopping from details', async ({
    page,
    productsPage,
    productDetailsPage,
  }) => {
    await productsPage.viewProduct(products.clientApp);
    await productDetailsPage.expectProductDetails(products.clientApp, products.clientAppPrice);
    await productDetailsPage.continueShopping();
    await productsPage.expectProductListing(products.clientApp);
    await expect(page).toHaveURL(/\/dashboard\/dash$/);
  });

  test('removes a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCart(products.clientApp);
    await productsPage.openCart();
    await cartPage.expectProductInCart(products.clientApp);
    await cartPage.deleteProduct(products.clientApp);
    await cartPage.expectProductDeleted(products.clientApp);
  });

  test(
    'completes an end-to-end purchase flow',
    { tag: ['@smoke', '@regression'] },
    async ({ productsPage, cartPage, checkoutPage, ordersPage }) => {
      await productsPage.addProductToCart(products.clientApp);
      await productsPage.openCart();
      await cartPage.expectProductInCart(products.clientApp);
      await cartPage.checkout();

      await checkoutPage.selectCountry('Ind', 'India');
      await checkoutPage.expectUserEmail(clientUser.email);
      await checkoutPage.placeOrder();

      const orderId = await checkoutPage.getOrderId();
      expect(orderId, 'A valid order ID should be displayed').toBeTruthy();

      await ordersPage.open();
      await ordersPage.openOrderDetails(orderId!);
      await ordersPage.expectOrderDetails(orderId!);
    },
  );
});
