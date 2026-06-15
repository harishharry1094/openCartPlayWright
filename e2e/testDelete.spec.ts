import { test, expect } from '@playwright/test';

test('infinite scrolling an findig a book', async ({page}) => {
    await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500');
    await page.waitForTimeout(5000);


    let previousHeight = 0;
    let bookFound = false;

    while(true)
    {
        const bookTitles = page.locator('h3').allTextContents();

        if((await bookTitles).includes('Rishi Sunak: The Rise'))
        {
            console.log('---------- ****YAY**** BOOK FOUND');
            bookFound = true;
            break;
        }
        await page.evaluate(()=>{
            window.scrollTo(0, document.body.scrollHeight);            
        });

        await page.waitForTimeout(2000);
        let currentHeight = await page.evaluate(()=>{ return document.body.scrollHeight});

        await test.slow();
        if(previousHeight==currentHeight)
        {
            console.log('---------End of the Page----------');
            break;
        }
    }

})