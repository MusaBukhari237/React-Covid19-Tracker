import { expect, test } from '@playwright/test';

const upstream = /^https:\/\/covid19\.mathdro\.id\/api(?:\/|$)/;
const corsHeaders = { 'access-control-allow-origin': 'http://127.0.0.1:4173' };
const totals = {
  confirmed: { value: 100 },
  recovered: { value: 80 },
  deaths: { value: 20 },
  lastUpdate: '2020-04-21T00:00:00Z',
};

test('global and selected-country data render charts', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => { errors.push(error.message); console.error(error.stack); });
  page.on('console', message => { if (message.type() === 'error') console.error(message.text()); });
  page.on('requestfailed', request => console.error(request.url(), request.failure()));
  await page.route(upstream, async route => {
    const path = new URL(route.request().url()).pathname;
    console.log('Mocked API path', path);
    const fixture = {
      '/api': totals,
      '/api/daily': [{ confirmed: { total: 100 }, deaths: { total: 20 }, reportDate: '2020-04-21' }],
      '/api/countries': { countries: [{ name: 'Test Country' }] },
      '/api/countries/Test%20Country': totals,
    };
    if (!(path in fixture)) {
      await route.fulfill({ status: 404, headers: corsHeaders });
      return;
    }
    await route.fulfill({ json: fixture[path], headers: corsHeaders });
  });
  await page.goto('/');
  await expect(page.getByText('Infected', { exact: true })).toBeVisible().catch(async error => {
    console.error('Page after populated response', await page.locator('body').innerText());
    throw error;
  });
  await expect(page.locator('canvas')).toBeVisible();
  await page.getByRole('combobox').selectOption('Test Country');
  await expect(page.getByText('Infected', { exact: true })).toBeVisible().catch(async error => {
    console.error('Page after populated response', await page.locator('body').innerText());
    throw error;
  });
  await expect(page.locator('canvas')).toBeVisible();
  expect(errors).toEqual([]);
});

test('API failure has a readable fallback', async ({ page }) => {
  await page.route(upstream, route => route.fulfill({ status: 503, headers: corsHeaders }));
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('COVID-19 data is currently unavailable.');
});
