import { expect, test } from '@playwright/test';
const LOGIN_SESSION = 'login-session.json';


test('Auto Fill OTP', async ({ page }) => {

    // Open website
    await page.goto('https://vizdom-dev.flipspaces.app/user/signin');

    // Enter email
    await page.getByTestId('text-field-email')
        .fill('mithin.kumar@caw.tech');

    // Click Get OTP
    await page.getByTestId('button-getOtp')
        .click();

    // Wait for API response
    const response = await page.waitForResponse(response =>
        response.status() === 200
    );

    // Convert response to text
    const responseText = await response.text();

    console.log("FULL RESPONSE:", responseText);

    // Extract only 6 digit OTP
    const otpMatch = responseText.match(/\d{6}/);

    // Store OTP
    const otp = otpMatch ? otpMatch[0] : '';

    console.log("OTP:", otp);

    // Wait for OTP textbox
    await page.waitForTimeout(3000);

    // Fill OTP
    await page.getByTestId('text-field-otp')
        .fill(otp);

    // Click Verify button
    await page.getByTestId('button-verifyOtp')
        .click();

    // Wait to see in headed mode
    await page.waitForTimeout(3000);
    await expect(
    page.locator('//*[text()="Approvals"]')
).toBeVisible();
await page.context().storageState({ path: LOGIN_SESSION });
})