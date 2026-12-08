import {test,expect} from "@playwright/test"


test("Test for launch Google application", async({page})=>{

    //open application
    await page.goto("https://www.google.com")

})