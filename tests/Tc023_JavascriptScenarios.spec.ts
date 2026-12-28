import {test,expect} from "@playwright/test";

test("Test for get the page title using Javascript", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    console.log("Page title is: "+await page.title());

    //javascript
   let pageTitle:string = await page.evaluate(()=>{
                                     return document.title;

    })
    console.log("Pagetitle is using JS: "+pageTitle);
})


test("Test for Page Refresh usng JS", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.waitForTimeout(1000);

//await page.reload()

await page.evaluate(()=>{
    window.history.go()
})
    await page.waitForTimeout(2000);
})

test("Test for Interacting with Webelement using Js",async({page})=>{

    await page.goto("https://formy-project.herokuapp.com/form");

    /*
document.querySelector() is a JavaScript DOM method that returns the 
first element within the document that matches a specified CSS selector.
*/

      await  page.evaluate(()=>{
            let fname=document.querySelector("#first-name") as HTMLInputElement;
            fname.value="Sarang";

            let radioEle=document.querySelector("#radio-button-2") as HTMLButtonElement;
            radioEle.click();
        })



await page.waitForTimeout(2000);

})

test("Test for hidden element automation", async({page})=>{
    await page.goto("https://www.letskodeit.com/practice")

    let inputEle=page.getByPlaceholder("Hide/Show Example");

    console.log("Is Element Visisble?: "+await inputEle.isVisible())//true
    console.log("Is Element Visisble?: "+await inputEle.isHidden()) //false

    //let's make inputEle hidden---->click to hide
    await page.getByRole('button',{name:"Hide"}).click();
    console.log("Is element hidden after click?: "+await inputEle.isHidden()); //true

    //fill data into hidden element
    await page.evaluate(()=>{
        let inputElement=document.querySelector("#displayed-text") as HTMLInputElement;
        inputElement.value="Hello All"
    })
    
    //click on show button
    await page.locator("#show-textbox").click();

    await page.waitForTimeout(2000);
})

//click on disable button to make element disabled


test("Test for automating disable elements",async({page})=>{

await page.goto("https://www.letskodeit.com/practice");

let inputEle=page.getByPlaceholder("Enabled/Disabled Field");
console.log("Is element is enabled?: "+await inputEle.isEnabled());//true
console.log("Is element is disabled?: "+await inputEle.isDisabled());//false

//click on disable button to make element disable
await page.locator("#disabled-button").click();
console.log("Is element is disabled after button click?: "+await inputEle.isDisabled());//true

//fill the value
//await inputEle.fill("Hello all");


page.evaluate(()=>{
    let ele=document.querySelector("#enabled-example-input") as HTMLInputElement;
    ele.value="Welcome all";
})

console.log("Is element is disabled after Js?: "+await inputEle.isDisabled());//true
await page.waitForTimeout(2000);
})