import { test, expect } from '../fixtures/test';

test.describe('Корзина', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });

  test('добавление товара обновляет счётчик корзины @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('добавление двух товаров отображает их в корзине', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.header.openCart();

    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
  });

  test('удаление товара из каталога скрывает счётчик', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });

  test('удаление товара на странице корзины очищает её', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.header.openCart();
    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.items).toHaveCount(0);  
  });
});