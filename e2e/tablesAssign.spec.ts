import {test,Locator, expect} from '@playwright/test';

test('static tables', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

const table = page.locator('table[name="BookTable"] tbody')
    const rows = (table.locator('tr'));
    console.log('No.of rows - ',(await rows.allInnerTexts()).length);
    
    expect((await rows.allInnerTexts()).length).toBe(7);

const cols = await table.locator('th');
expect((await cols.allInnerTexts()).length).toBe(4);

const rowTwo =  rows.nth(2).locator('td');
console.log('2nd row data - ',await rowTwo.allInnerTexts())

const allCells = rows.locator('td');
console.log(await allCells.allInnerTexts())

for (let row of (await rows.all()).slice(1))
{
    const authName = await row.locator('td').nth(1).innerText();
    const bookname = await row.locator('td').nth(0).innerText();
    if(authName==='Mukesh')
    {
        console.log(`${authName} ${bookname}`)
    }
}

})

test.only('pagination tables', async({page})=>{
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    let hasmorepages = true;
        const entriesDropdown = page.locator('select#dt-length-0');
        const rows = page.locator('table#example tbody tr');
    await entriesDropdown.selectOption('10');
    let rowsCount = await rows.count()
    while(hasmorepages===true)
    {
        
        console.log('no.of rows are - ',await rows.count());
        
        for (let row of await rows.all())
        {
            console.log('   ',await row.innerText());
        
        }
        const nextButton = await page.locator('button[aria-label="Next"]');
        const isdisabled = await nextButton.getAttribute('class');
        
        if(isdisabled?.includes('disabled'))
        {
            hasmorepages = false;
        }else{
            expect(await rows.count()).toBe(rowsCount)
            await nextButton.click();
            await page.waitForTimeout(2000);
        }
    }

})