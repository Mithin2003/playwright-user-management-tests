import { expect, test } from '@playwright/test';
import { TypeOfInd, LeadSource      } from '../enums/proj-creation.enum';
import { Dropdown } from '../enums/dropdown.enum';
import { BasePage } from '../base/base.page';
const LOGIN_SESSION = 'login-session.json';
const LEAD_NAME = 'Mithin-jul09';
const LEAD_EMAIL = 'testingtm07@gmail.com';

test.use({ storageState: LOGIN_SESSION });

test('Your test name', async ({ page }) => {
    await page.goto('https://vizdom-dev.flipspaces.app');

    await expect(
        page.locator('//*[text()="Approvals"]')
    ).toBeVisible();

    await page.getByTestId('menu-item-sales').hover();

    await page.getByText('Sales', { exact: true }).click();

    await expect(page.getByTestId('label-title')).toBeVisible();

    await page.getByTestId('button-addNewLead').click();

    await expect(page.getByTestId('label-addNewLead')).toBeVisible();

    await page.getByTestId('input-leadName').fill(LEAD_NAME);

    await page.getByTestId('dropdown-country').click();

await page.getByRole('option', { name: 'IN' }).click();
await page.getByTestId('dropdown-sbu').click();
await page.getByRole('option', { name: 'South' }).click();
await page.getByTestId('dropdown-leadType').click();
await page.getByRole('option', { name: 'Build (B)' }).click();
await page.getByTestId('dropdown-channel').click();
await page.getByRole('option',{ name: 'Online'}).click();
await page.getByTestId('dropdown-source').click();
await page.getByRole('option', {name : 'Digital Marketing'}).click();
await page.getByTestId('dropdown-subSource').click();
await page.getByRole('option', {name : 'Meta'}).click();
await page.getByTestId('input-leadName').nth(1).fill('20');
await page.getByTestId('input-leadName').nth(2).fill(LEAD_EMAIL);
await page.getByTestId('button-save').click();
await page.waitForTimeout(10000);
await page.getByTestId('label-link-leadName-Mithin-jul09').isVisible();
 });

// call testdata method and get dat