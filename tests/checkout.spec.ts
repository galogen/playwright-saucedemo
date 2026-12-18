import { test, expect } from '../fixtures/test';

const customer = {
  firstName: 'Eduard',
  lastName: 'Galiaskarov',
  postalCode: '12345',
};

test.describe('Оформление заказа', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.open();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.header.openCart();
    await cartPage.checkout();
  });

  test('успешное оформление заказа @smoke', async ({ checkoutPage }) => {
    await test.step('Заполнить данные покупателя', async () => {
      await checkoutPage.fillInfo(customer);
    });

    await test.step('Проверить сумму и завершить заказ', async () => {
      await expect(checkoutPage.totalLabel).toHaveText('Total: $32.39');
      await checkoutPage.finish();
    });

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('ошибка при пустом имени', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo({ ...customer, firstName: '' });
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('после оформления счётчик корзины исчезает', async ({ checkoutPage, inventoryPage }) => {
    await checkoutPage.fillInfo(customer);
    await checkoutPage.finish();

    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });
});