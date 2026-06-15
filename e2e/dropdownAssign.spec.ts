import {test, expect, Locator} from "@playwright/test";

test('Interact with ORDERBY dropdown',async({page})=>{
    await page.goto('https://bstackdemo.com/');
    const drpdwnOptions = await page.locator('select');
    expect(drpdwnOptions).toBeVisible();
    expect(drpdwnOptions).toBeEnabled();
    await drpdwnOptions.selectOption('Lowest to highest');    
    await page.waitForTimeout(3000);
})

test('Print PRODUCT INFORMATION', async({page})=>{
    await page.goto('https://bstackdemo.com/#');
    const drpdwnOptions = await page.locator('select');
    expect(drpdwnOptions).toBeVisible();
    expect(drpdwnOptions).toBeEnabled();
    expect(page.locator('select>option')).toHaveCount(3);
    await drpdwnOptions.selectOption('Lowest to highest');  
    await page.waitForTimeout(5000);
    const prices = await page.locator('small+b').allTextContents();

    
    for(const text of prices )
        {
            //console.log('Prices of all products -',text)
        }
        expect(prices.length).toBe(25);

        
const productName = await page.locator('p[class="shelf-item__title"]').allTextContents();
        
            for(const text of productName )
        {
            //console.log('Names of all products -',text);            
        }
        
for(let i=0; i<productName.length; i++)
{
    console.log(`${productName[i]} - ${prices[i]}`);

}
        console.log(`lowest product and it's price - ${productName[0]} - ${prices[0]}`);
        console.log(`highest product and it's price - ${productName[productName.length-1]} - ${prices[prices.length-1]}`);
        expect(productName.length).toBe(prices.length);
})



test.only("Verify dropdown contains duplicates",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropDownOptions:Locator=page.locator('#colors>option');  // having duplicates
    //const dropDownOptions:Locator=page.locator('#animals>option');  // not having duplicates
    
    const optionsText:string[]=(await dropDownOptions.allTextContents()).map(text=>text.trim());


    const myset=new Set<string>();   // Set - duplicates not allowed
    const duplicates:string[]=[];    // array  - duplicates allowed

    for(const text of optionsText)
    {
            myset.add(text);
    }
        console.log("unique options found..", myset);
        console.log("array with duplicates",optionsText)
    
    //await page.waitForTimeout(5000);
})

//flipkart  -  ul li[class='Swx5kP'] a