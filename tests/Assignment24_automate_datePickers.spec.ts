import { test, expect } from "@playwright/test";



// Assignment 24: DatePicker
// Navigate to https://testautomationpractice.blogspot.com/ app and automate datepickers

test("Test datepicker as per user expectation for testautomationpractice application",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForLoadState('domcontentloaded');

    //user expectation
    let expDay:string="26";
    let expMonth:string="April";
    let expYear:string="2027";
 await page.locator("input[id='datepicker']").waitFor({state:'visible',timeout:1000})
    
 await page.locator("input[id='datepicker']").click();

 while (true)
 {
 let actMonth = await page.locator("span.ui-datepicker-month").first().innerText();
 let actYear = await page.locator("span.ui-datepicker-year").first().innerText();


   // console.log(actMonth)
   // console.log(actYear)

        if(actMonth.includes(expMonth)&& actYear.includes(expYear))
    {
        console.log("Expected Month Found");
        break;
    }
    else
    {   
        //click on arrow
        
         await page.getByText("Next").first().click()

    }

}
//select date
await page.locator("td[data-handler='selectDay']").filter({hasText:expDay}).first().click();


    await page.waitForTimeout(2000);
})