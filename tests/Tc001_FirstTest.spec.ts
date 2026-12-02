//start playwright test runner

import{test} from "@playwright/test"

test("Test for launch Google application", async({page})=>{

    //open application
    await page.goto("https://www.google.com")

})

test("Test for launch of Facebook application", async({page})=>{

    //open application
    await page.goto("https://www.facebook.com");
})