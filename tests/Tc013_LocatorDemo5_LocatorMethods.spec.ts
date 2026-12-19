/*
Playwright Locator Methods
==============================
Locator.first():Locator
==================
Returns locator to the first matching element.

Locator.last():Locator
Returns locator to the last matching element.

nth(0 based index):Locator
Returns locator to the n-th matching element. It's zero based, nth(0) selects the first element.

*/
import {test,expect} from "@playwright/test"

test("Test for locator methods", async({page})=>{

    await page.goto("https://www.letsdoit.com/practice");

    await page.locator("input[type=radio]").first().click();

    await page.locator("input[type=radio]").last().click();

    await page.locator("input[type=radio]").nth(1).click(); //0 base index

    await page.waitForTimeout(2000)
})