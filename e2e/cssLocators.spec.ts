// 2types of css locators

// 1) absolute CSS locators
// 2) relative CSS locators

//relative CSS locators -
   
//tag with Id             # = idname
//tag with class name     . = class name
//tag with any attribute and value        [attribute=value]
//tag with class, id and attribute and value           .class[attribute=value]     #idname[attribute=value]

// 1) absolute CSS locators

//:nth-child(), :first-child, :last-child   --- to catch child elements
//*     --- 
//+     ---
//$     ---
//^     ---
import {test, expect, Locator} from '@playwright/test';
  
test("Navigate to css webpage and perform actions",async ({page})=>{
await page.goto('https://demowebshop.tricentis.com/');
await page.locator("input#small-searchterms[name='q']").fill('shit');  
})