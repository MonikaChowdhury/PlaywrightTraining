/*
PlayWright locator methods
============================
Locator.first(): Locator
=======================
Returns locator to the first matching element

locator.last(): Locator
Returns locator to the last mathing element

nth(0 based indes)

*/

import{test, expect} from "@playwright/test"

test("Test for Get the visible text of element", async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login")

    //strict mode violation: locator('//h2') resolved to 2 elements
    //first match
    let text1:string|null=await page.locator("//h2").first().textContent()

    //await expect(text1).toBe("New Customer")
    await expect(page.locator("//h2").first()).toHaveText("New Customer")
    console.log("visible text with textcontent(): "+text1)

    //innerText
    let text2:string=await page.locator("//h2").last().innerText();

    //assertion
    await expect(page.locator("//h2").last()).toHaveText("Returning Customer");
    console.log("Visible text with innerText() for last element: "+text2);
})

test("difference between innertext and textcontent", async({page})=>{

    await page.goto("https://www.amazon.com/")

    let text1:string|null=await page.locator("//span[normalize-space()='Cart']").last().textContent();
    console.log(text1);

    let text2:string=await page.locator("//span[normalize-space()='Cart']").last().innerText();
    console.log(text2);
})



