import {test, expect, Locator} from '@playwright/test';

test("Navigate to sample webpage",async ({page})=>{
    await page.goto('http://127.0.0.1:5500/tests/app.html');
    await expect(page.getByRole('heading', {name:'Playwright Locators Demonstration'})).toBeVisible()
    await expect(page.getByText('Locate elements by their explicit or implicit ARIA roles.')).toBeVisible();
    await expect(page.getByText('Buttons')).toBeVisible();

    let buttonPrimary:Locator = await page.getByRole("button", {name:'Primary Action'});    
    await buttonPrimary.highlight();
    await expect(buttonPrimary).toBeVisible();
    await buttonPrimary.click();
    const toggleButton:Locator = page.getByRole('button', {name:'Toggle Button'});
    await expect(toggleButton).toBeVisible();
    await toggleButton.click();
    await expect(page.getByText('Div with button role')).toBeVisible();

    await expect(page.getByText('Form Elements')).toBeVisible();
    await expect(page.getByLabel('Username:')).toBeVisible();
    await page.getByRole("textbox",{name:'username'}).fill('harish');
    await page.getByRole("checkbox",{name:' Accept terms '}).check();

    await expect(page.getByText('Navigation')).toBeVisible();
    await expect(page.getByRole("link", {name: 'Home'}).first()).toBeVisible();
    await page.getByRole("link", {name: 'Home'}).first().highlight();
    await page.getByRole("link", {name: 'Home'}).first().click();

    await page.getByRole("link", {name: 'Products'}).first().click();
    await page.getByRole("link", {name: 'Contact'}).first().click();
    //await page.waitForTimeout(5000);
    await expect(page.getByText('This is an important alert message!')).toBeVisible();

    await page.getByText('Submit Form').focus()    
    await page.getByText('Submit Form').click()

    await page.getByText('Locate form controls by their associated label text.').focus();
    await page.getByText('Locate form controls by their associated label text.').highlight();
    await page.getByRole('textbox',{name:'email'}).fill('abc@gmail.com');
    await page.getByRole('textbox',{name:'password'}).fill('abcpass');
    await page.getByLabel('Your Age:').fill("20");
    
    await page.getByLabel(' Standard').focus();
    await page.getByLabel(' Standard').click();
    await page.getByLabel(' Express').scrollIntoViewIfNeeded();
    await page.getByLabel(' Express').click();

    await page.getByPlaceholder('Enter your full name').fill('testname');
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('9876543211');
    await page.getByPlaceholder('Type your message here...').fill('9876543211 testname');
    await page.getByPlaceholder('Search products...').fill('craddle');
    await page.getByRole('button', {name:'Search'}).scrollIntoViewIfNeeded();
    await page.getByRole('button', {name:'Search'}).click();
    
    
    await expect(page.getByTitle("Home page link")).toHaveText("Home");
await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML");
await expect(page.getByTitle("Tooltip text")).toHaveText("This text has a tooltip");
    
await expect(page.getByTestId("profile-name")).toHaveText("John Doe");
await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
await page.getByTestId("edit-profile-btn").click();
await page.getByTestId("nav-home").click();
await page.getByTestId("nav-products").click();
await page.getByTestId("nav-contact").click();

await page.waitForTimeout(5000);


})
