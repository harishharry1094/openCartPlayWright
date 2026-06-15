import {test, expect, Page, Locator} from "@playwright/test"

test("date picker", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");    

    const reqDay = '21';
    const reqMonth = 'December';
    const reqYear = '2012'
    await page.locator("input#datepicker").click();
    await page.waitForTimeout(3000); 

    await selectDate(reqYear, reqMonth, reqDay, false);
    await page.waitForTimeout(3000);


    async function selectDate(targetYear: string, targetMonth: string, targetDay: string, isFuture: boolean) {
    let dateSelection = false;

    while (!dateSelection) {
        const currentMonth = await page.locator('.ui-datepicker-title span:nth-child(1)').innerText();
        const currentYear = await page.locator('.ui-datepicker-title span:nth-child(2)').innerText();

        if (currentMonth === targetMonth && currentYear === targetYear) {
            const dateClick = await page.locator('a.ui-state-default').all();
            for (let date of dateClick) {
                if (await date.innerText() === targetDay) {
                    await date.click();
                    dateSelection = true;
                    break;
                }
            }
        } else {
            if (isFuture) {
                await page.locator("a.ui-datepicker-next span").click();
            } else {
                await page.locator("a.ui-datepicker-prev span").click();
            }
        }
    }
}


})

