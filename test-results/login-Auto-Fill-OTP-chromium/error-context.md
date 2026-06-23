# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Auto Fill OTP
- Location: tests\login.spec.ts:5:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//*[text()="Approvals"]')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('//*[text()="Approvals"]')

```

```yaml
- heading "Login" [level=1]
- textbox "Email" [disabled]: mithin.kumar@caw.tech
- textbox "OTP": "158021"
- heading "OTP expires in 4 minutes 47 seconds" [level=4]
- button "Verify OTP"
- img
- paragraph: "Error:"
- paragraph: OTP is invalid or expired
- separator
- button:
  - img
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | const LOGIN_SESSION = 'login-session.json';
  3  | 
  4  | 
  5  | test('Auto Fill OTP', async ({ page }) => {
  6  | 
  7  |     // Open website
  8  |     await page.goto('https://vizdom-dev.flipspaces.app/user/signin');
  9  | 
  10 |     // Enter email
  11 |     await page.getByTestId('text-field-email')
  12 |         .fill('mithin.kumar@caw.tech');
  13 | 
  14 |     // Click Get OTP
  15 |     await page.getByTestId('button-getOtp')
  16 |         .click();
  17 | 
  18 |     // Wait for API response
  19 |     const response = await page.waitForResponse(response =>
  20 |         response.status() === 200
  21 |     );
  22 | 
  23 |     // Convert response to text
  24 |     const responseText = await response.text();
  25 | 
  26 |     console.log("FULL RESPONSE:", responseText);
  27 | 
  28 |     // Extract only 6 digit OTP
  29 |     const otpMatch = responseText.match(/\d{6}/);
  30 | 
  31 |     // Store OTP
  32 |     const otp = otpMatch ? otpMatch[0] : '';
  33 | 
  34 |     console.log("OTP:", otp);
  35 | 
  36 |     // Wait for OTP textbox
  37 |     await page.waitForTimeout(3000);
  38 | 
  39 |     // Fill OTP
  40 |     await page.getByTestId('text-field-otp')
  41 |         .fill(otp);
  42 | 
  43 |     // Click Verify button
  44 |     await page.getByTestId('button-verifyOtp')
  45 |         .click();
  46 | 
  47 |     // Wait to see in headed mode
  48 |     await page.waitForTimeout(3000);
  49 |     await expect(
  50 |     page.locator('//*[text()="Approvals"]')
> 51 | ).toBeVisible();
     |   ^ Error: expect(locator).toBeVisible() failed
  52 | await page.context().storageState({ path: LOGIN_SESSION });
  53 | })
```