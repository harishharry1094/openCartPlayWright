//DOM(document object model) - api interface created by browser, 
// it contains all the elements of the webpage, we can interact with those elements using playwright locators
//There are different types of locators in playwright like css selector, xpath, text, role, etc
//          PLAYWRIGHT LOCATORS
// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

import { test, expect, Locator } from '@playwright/test'; 

test("", async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");
        // await page.waitForTimeout(5000)

    // page.getByAltText() to locate an element, usually image, by its text alternative, 
    // use when ur element supports alt text such as images

     const logo:Locator = await page.getByAltText("nopCommerce demo store");
     await expect(logo).toBeVisible();
  
     // page.getByText() - find element by text it contains, strings and substrs can be used
     //use this locator to find non-interactive elements like p,span,div,....
     //for interactive elements use 'role' locators (ex - button, input, a.....)

     const text:Locator = page.getByText("Welcome to our store");
     expect(text).toBeVisible();

    //  const regText:Locator = page.getByText(/WelcoMe\s+tO\s+Our\s+Store/i); //reg exp can also be used 
    //  expect(regText).toBeVisible();

     const roleEle:Locator = await page.getByRole('link',{name:'Register'});
     expect(roleEle).toBeVisible();
     roleEle.click();
     await page.waitForTimeout(10000)
     expect(page.getByRole('heading',{name:'Your Personal Details'})).toBeVisible();
    })