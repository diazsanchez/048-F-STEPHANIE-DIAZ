const { test, expect } = require('@playwright/test');

// Ajusta BASE_URL con la variable de entorno BASE_URL o usa la URL local por defecto.
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const BASE = BASE_URL.replace(/\/$/, '');

test.describe('Registro de usuario - Buggy Cars (casos solicitados)', () => {
  test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/register`);
  });

  test('Registro exitoso con contraseña válida', async ({ page }) => {
    const unique = Date.now();
    await page.getByLabel('Login').fill(`user${unique}`);
    await page.getByLabel('First Name').fill('María');
    await page.getByLabel('Last Name').fill('Gómez');
    // Contraseña que cumple: mínimo 8, mayúscula, minúscula, número, especial
  await page.getByLabel('Password', { exact: true }).fill('Abcd1234!');
  await page.getByLabel('Confirm Password', { exact: true }).fill('Abcd1234!');

    const registerBtn = page.getByRole('button', { name: 'Register' });
    await expect(registerBtn).toBeEnabled();

    // Hacer clic y comprobar mensaje de éxito en la página
    await registerBtn.click();
    await expect(page.locator('text=Registration is successful')).toBeVisible({ timeout: 5000 });
  });

  test('Falla si faltan campos obligatorios', async ({ page }) => {
    // No completamos campos
    const registerBtn = page.getByRole('button', { name: 'Register' });
    // El botón debe permanecer deshabilitado cuando faltan campos
    await expect(registerBtn).toBeDisabled();
  });

  test('Falla por contraseña corta (<8 caracteres)', async ({ page }) => {
    const unique = Date.now();
    await page.getByLabel('Login').fill(`short${unique}`);
    await page.getByLabel('First Name').fill('Ana');
    await page.getByLabel('Last Name').fill('Lopez');
  await page.getByLabel('Password', { exact: true }).fill('Ab1!');
  await page.getByLabel('Confirm Password', { exact: true }).fill('Ab1!');

    const registerBtn = page.getByRole('button', { name: 'Register' });
    // Intentar enviar y validar que NO aparece el mensaje de éxito
    await registerBtn.click();
    await expect(page.locator('text=Registration is successful')).not.toBeVisible({ timeout: 3000 });
  await expect(page).toHaveURL(`${BASE}/register`);
  });

  test('Falla por contraseña sin requisitos (mayúscula/minúscula/número/especial)', async ({ page }) => {
    const unique = Date.now();
    await page.getByLabel('Login').fill(`weak${unique}`);
    await page.getByLabel('First Name').fill('Carlos');
    await page.getByLabel('Last Name').fill('Ruiz');
    // Ejemplo: solo minúsculas
  await page.getByLabel('Password', { exact: true }).fill('abcdefgh');
  await page.getByLabel('Confirm Password', { exact: true }).fill('abcdefgh');

    const registerBtn = page.getByRole('button', { name: 'Register' });
    // Intentar enviar y validar que NO aparece el mensaje de éxito
    await registerBtn.click();
    await expect(page.locator('text=Registration is successful')).not.toBeVisible({ timeout: 3000 });
  await expect(page).toHaveURL(`${BASE}/register`);
  });

  test('No permite registrar un mismo usuario más de una vez', async ({ page }) => {
    const username = `dupuser${Date.now()}`;
    const registerBtn = page.getByRole('button', { name: 'Register' });

    // Primer registro (campos válidos)
    await page.getByLabel('Login').fill(username);
    await page.getByLabel('First Name').fill('Luis');
    await page.getByLabel('Last Name').fill('Gómez');
  await page.getByLabel('Password', { exact: true }).fill('Aa1!aaaa');
  await page.getByLabel('Confirm Password', { exact: true }).fill('Aa1!aaaa');
    await expect(registerBtn).toBeEnabled();
    await registerBtn.click();
    await expect(page.locator('text=Registration is successful')).toBeVisible({ timeout: 5000 });

    // Volver a la página de registro e intentar registrar de nuevo con el mismo username
    await page.goto(`${BASE_URL}/register`);
    await page.getByLabel('Login').fill(username);
    await page.getByLabel('First Name').fill('Luis');
    await page.getByLabel('Last Name').fill('Gómez');
    await page.getByLabel('Password', { exact: true }).fill('Aa1!aaaa');
    await page.getByLabel('Confirm Password', { exact: true }).fill('Aa1!aaaa');
    await page.getByRole('button', { name: 'Register' }).click();
    // El intento duplicado no debe mostrar el mensaje de éxito
    await expect(page.locator('text=Registration is successful')).not.toBeVisible({ timeout: 3000 });
  await expect(page).toHaveURL(`${BASE}/register`);
  });
});
