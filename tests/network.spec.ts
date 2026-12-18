import { test, expect } from '../fixtures/test';

test.describe('Сетевые перехваты', () => {
  test('каталог работает без загрузки картинок', async ({ page, inventoryPage }) => {
    await page.route('**/*.jpg', route => route.abort());

    await inventoryPage.open();
    await expect(inventoryPage.items).toHaveCount(6);

    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('мок ошибки 500 при открытии каталога', async ({ page }) => {
    await page.route('**/inventory.html', route =>
      route.fulfill({
        status: 500,    
        contentType: 'text/html',
        body: '<h1>500 Server Error</h1>',
      }),
    );

    const response = await page.goto('/inventory.html');
    expect(response?.status()).toBe(500);
    await expect(page.getByRole('heading', { name: '500 Server Error' })).toBeVisible();
  });
});