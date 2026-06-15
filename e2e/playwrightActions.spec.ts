import {test, expect, Locator} from "@playwright/test"

test('checkboxes', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    //check all the checkboxes 

    const wdays:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const checkboxes:Locator[]=wdays.map(function(index){ 
        return page.getByLabel(index)
    })
    
    for(const checkbox of checkboxes)
    {
        await checkbox.check();
        await checkbox.isChecked();
    }
    

        for(const checkbox of checkboxes.slice(-3))
    {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }


        for(const checkbox of checkboxes)
    {
           if(await checkbox.isChecked())
            {
            await checkbox.uncheck();
            await page.waitForTimeout(2000);
            //await checkbox.isChecked();
            }
            else{
                await checkbox.check();
                await checkbox.isChecked();
            }
    }

})