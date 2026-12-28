import {test,expect} from "@playwright/test"

test("test datepicker as per format mm/dd/yyyy", async({page})=>{

    await page.goto("https://formy-project.herokuapp.com/datepicker");
    await page.getByPlaceholder("mm/dd/yyyy").fill("12/25/2026");

    await page.waitForTimeout(2000);

})


test("Test datepicker as per user expectation",async({page})=>{

    await page.goto("https://formy-project.herokuapp.com/datepicker");

    //user expectation
    let expDay:string="16";
    let expMonth:string="April";
    let expYear:string='2027'

    //click on calander
    await page.getByPlaceholder("mm/dd/yyyy").click();

    while(true)
    {
    //select month
    let data=await page.locator("th.datepicker-switch").first().innerText();
    //console.log(data) //December 2026
    let actMonth=data.split(" ")[0];
    let actYear=data.split(" ")[1];

    //console.log(actMonth)
    //console.log(actYear)

    if(actMonth.includes(expMonth)&& actYear.includes(expYear))
    {
        console.log("Expected Month Found");
        break;
    }
    else
    {   
        //click on arrow
        await page.locator("th.next").first().click();

    }

}
//select date
await page.locator("td[class^='day']").filter({hasText:expDay}).first().click();


    await page.waitForTimeout(2000);
})

test.only("Test datepicker as per user expectation fro redbus application",async({page})=>{

    await page.goto("https://www.redbus.in/");

    await page.waitForLoadState('domcontentloaded');

    //user expectation
    let expDay:string="26";
    let expMonth:string="April";
    let expYear:string="2027";
 await page.locator("div[aria-label='Select date of journey']").waitFor({state:'visible',timeout:1000})
    
 await page.locator("div[aria-label='Select date of journey']").click();

 while (true)
 {
 let data = await page.locator("p[class^='monthYear']").first().innerText();
 //console.log(data);

  let actMonth=data.split(" ")[0];
    let actYear=data.split(" ")[1];

      //console.log(actMonth)
    //console.log(actYear)

        if(actMonth.includes(expMonth)&& actYear.includes(expYear))
    {
        console.log("Expected Month Found");
        break;
    }
    else
    {   
        //click on arrow
        await page.locator("i[aria-label^='Next month']").first().click();

    }

}
//select date
await page.locator("div.calendarDate").filter({hasText:expDay}).first().click();


    await page.waitForTimeout(2000);
})