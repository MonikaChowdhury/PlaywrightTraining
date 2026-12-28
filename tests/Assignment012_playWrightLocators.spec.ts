import{test,expect}from "@playwright/test"

test("test byt getByRole() locators", async ({page})=>{
    page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByRole('button',{name:'Primary Action'}).click();
    await page.getByRole('button',{name:'Toggle Button'}).click();

    await page.getByRole('textbox',{name:'Username'}).fill("TestName");
    await page.getByRole('checkbox',{name:'Accept terms'}).check();




})