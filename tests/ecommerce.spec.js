const { test, expect } = require('@playwright/test');

test('E-commerce flow - Purchase iPhone X', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Login
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');
  
  // Wait for navigation to products page
  await page.waitForURL('**/angularpractice/shop');
  
  // Find and click Add button for iPhone X
  const products = await page.locator('.card-title');
  const addButtons = await page.locator('.card-footer button');
  
  for (let i = 0; i < await products.count(); i++) {
    const productName = await products.nth(i).textContent();
    if (productName.includes('iphone X')) {
      await addButtons.nth(i).click();
      break;
    }
  }
  
  // Go to cart
  await page.click('a.nav-link.btn.btn-primary');
  
  // Verify iPhone X is in cart
  const cartItems = await page.locator('h4.media-heading');
  await expect(cartItems).toContainText('iphone X');
  
  // Proceed to checkout
  await page.click('.btn-success');
  
  // Verify success message
  const successMessage = await page.locator('.alert-success');
  await expect(successMessage).toBeVisible();
  await expect(successMessage).toContainText('Success');
});