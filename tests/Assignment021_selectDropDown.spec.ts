import{test,expect, Locator} from "@playwright/test"

// Assignment 21: <select> dropdown
// Naviate to https://www.amazon.in/ and automate dropdown with
// properties:visible text,label,value,index

test("Select DropDown test",async({page})=>{
    await page.goto("https://www.amazon.in/")

    await page.locator("#searchDropdownBox").click();
    await page.locator("//select[@id='searchDropdownBox']").selectOption({label:'Alexa Skills'})
    //with visible text
    await page.locator("//select[@id='searchDropdownBox']").selectOption("Amazon Fashion")
    await page.locator("//select[@id='searchDropdownBox']").selectOption({value:'search-alias=alexa-skills'})
   let valueByIndex:string[]= await page.locator("//select[@id='searchDropdownBox']").selectOption({index:2})
   console.log(valueByIndex)
        
    })

    //Assignment 22: Navigate to https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/ app and automate all dropdowns
    test("Test for Automating Js Dropdown with filter()",async({page})=>{

    await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");

//     //click on  dropdown
//    await page.getByPlaceholder("Select").last().click();

//     //Locator chaining:locator().locator().action
//     // await page.locator("input[placeholder='Type to filter']").first().waitFor({state:'visible'})
//     let allOptions:Locator=await page.locator("li.ComboTreeItemChlid").locator("span.comboTreeItemTitle");
//     console.log("Total Options: "+await allOptions.count());

     await page.getByPlaceholder("Select").last().fill("choice 2");
     await page

    



        })