import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.use({ storageState: { cookies: [], origins: [] } });

test('успешный вход @smoke', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

const negativeCases = [
  {
    name: 'заблокированный пользователь',
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedError: 'Sorry, this user has been locked out.',
  },
  {
    name: 'неверный пароль',
    username: 'standard_user',
    password: 'wrong_password',
    expectedError: 'Username and password do not match',
  },
  {
    name: 'пустой логин',
    username: '',
    password: 'secret_sauce',
    expectedError: 'Username is required',
  },
];

for (const c of negativeCases) {
  test(`ошибка входа: ${c.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(c.username, c.password);

    await expect(loginPage.errorMessage).toContainText(c.expectedError);
  });
}