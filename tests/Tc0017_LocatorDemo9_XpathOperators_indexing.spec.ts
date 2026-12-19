import {test, expect} from "@playwright/test"

test("Test for Xpath Operators and indexing", async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register")

    //first name
    await page.locator("//input[@placeholder='First Name' and @class='form-control']").fill("Monika")

    //last name
    await page.locator("//input[@id='input-lastname' and @class='form-control']").fill("Chowdhury")

    //Dynamic email id
    let email = "Mon"+new Date().getTime()+"@gmail.com"

    //email: Xpath with index(DOM index)
    //await page.locator("(//input[@class='form-control'])[3]").fill("Mon@gmail.com")
    await page.locator("(//input[@class='form-control'])[3]").fill(email);


    //Telephone: Xpath with index(DOM index)
    await page.locator("(//input[@class='form-control'])[4]").fill("1234454");

    //password: xpath with postion()
    await page.locator("(//input[@class='form-control'])[position()=5]").fill("Test123#");

    //confirm password: xpath with postion
    await page.locator("(//input[@class='form-control'])[position()=6]").fill("Test123#");

    //initial status is radio button should not be checked: -ve
    await expect(page.locator("(//input[@type='radio'])[2]")).not.toBeChecked;

    //check the radio button
    //await page.locator("//input[@type='radio']").nth(2).check();
    await page.locator("(//input[@type='radio'])[2]").check();
    //yes radio button should be checked

    await expect(page.locator("(//input[@type='radio'])[2]")).toBeChecked();

    //check privacy checkbox
    await page.locator("//input[@type='checkbox']").check();

    //click continue button
    await page.locator("(//input[@type='submit'])").click();

    await expect(page.locator("//h1").last()).toHaveText("Your Account Has Been Created!")
    console.log("Success message is: ",await page.locator("//h1").last().innerText())

})