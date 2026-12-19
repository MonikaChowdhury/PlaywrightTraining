import {test,expect} from "@playwright/test";

test("Test for cssIndexing for opencart application",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/forgotten");

    let text:string=await page.locator("div.list-group>a:nth-child(4)").innerText();
        console.log("option name is: "+text);

        await page.waitForTimeout(2000);

})