import {test,expect, Locator} from "@playwright/test"

//allInnerTexts()

test("Test for locator methods", async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    let allOptions:string[] = await page.locator("div.list-group a").allInnerTexts();

    console.log("Total elements are: "+allOptions.length); //13

    //Ensures the Locator resolves to an exact number of DOM nodes.
    await expect (page.locator("div.list-group a")).toHaveCount(13);

    // print alloptions
    for(let i of allOptions)
    {
        console.log(i)
    }

    //OR
    console.log(allOptions);

})

//all()

test("Test for multiple elements automation with all()", async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    let allOptions:Locator[] = await page.locator("div.list-group a").all();

    console.log("Total elements are: "+allOptions.length); //13

    //Ensures the Locator resolves to an exact number of DOM nodes.
    await expect (page.locator("div.list-group a")).toHaveCount(13);

    // print alloptions
    for(let i of allOptions)
    {
        console.log(await i.innerText())
        if((await i.innerText()).includes("Forgotten Password"))
        {
            console.log("Expected Option Found")
            await i.click();
            break;
        }
    }

})
test.only("Test for Google search scenario",async({page})=>{

await page.goto("https://www.google.com/");

await page.locator("textarea[aria-label='Search']").fill("PlayWright");

//synchronization issue: time mapping problem in between app and tool
await page.locator("ul[role='listbox']>li").first().waitFor({state:'visible'});

//list will appear
let allOptions:string[] = await page.locator("ul[role='listbox']>li").allInnerTexts();

console.log("Total search elements are: "+allOptions.length); //10

for (let i in allOptions)
{
    console.log(allOptions[i]);
}
await page.waitForTimeout(2000);

})