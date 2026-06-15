import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await expect(page.getByRole('textbox', { name: 'Enter Name' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Enter EMail' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Enter Phone' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('harish');
  await page.getByRole('textbox', { name: 'Enter EMail' }).click();
  await page.getByRole('textbox', { name: 'Enter EMail' }).fill('emo.gmai.com');
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('9988445500');
  await expect(page.getByRole('textbox', { name: 'Enter Phone' })).toHaveValue('9988445500');
  await expect(page.locator('h3')).toContainText('GUI Elements');
  await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Female' })).toBeVisible();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeChecked();
  await page.getByRole('checkbox', { name: 'Monday' }).check();
  await expect(page.getByRole('checkbox', { name: 'Monday' })).toBeChecked();
});