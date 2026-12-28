import {test,expect, Locator} from "@playwright/test"

test("test for Redbus app dropdown:Autosuggestion", async ({page})=>{
    await page.goto("https://www.redbus.in/");

    await page.locator("#srcinput").fill("Pune")

    //statis wait
    await page.waitForTimeout(1500);

    await page.locator("div.suggestion-item div[role='heading']").first().waitFor({state:'visible'});

   let allOptions:Locator[]= await page.locator("div.suggestion-item div[role='heading']").all();
   console.log("Total options are "+allOptions.length);

    for(let option of allOptions)
    {
        console.log(await option.innerText());
        //Katraj
        if((await option.innerText()).includes("Katraj"))
        {
            console.log("Element Found");
            await option.click()
            break;
        }
           
    }

    await page.waitForTimeout(2000);
})

test("test for Redbus app dropdown with filter()", async ({page})=>{
    await page.goto("https://www.redbus.in/");

    await page.locator("#srcinput").fill("Pune")

    //statis wait
    await page.waitForTimeout(1500);

    await page.locator("div.suggestion-item div[role='heading']").first().waitFor({state:'visible'});

   let allOptions:Locator= await page.locator("div.suggestion-item div[role='heading']")
   console.log("Total Options are: "+await allOptions.count());

   await allOptions.filter({hasText:"Katraj"}).click();

})


test.only("Test for Automating Js Dropdown with filter()",async({page})=>{

   await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/', {waitUntil: 'domcontentloaded',});

    //click on dropdown
    await page.getByPlaceholder("Select").first().click();

    //Locator chaining: locator().locator().click()

  let allOptions:Locator= await page.locator("div.comboTreeDropDownContainer").first().locator("span.comboTreeItemTitle");
  console.log("Total Options: "+await allOptions.count());

 // await page.waitForTimeout(2000);

  //select specific option: hasText
  //Matches elements conatining specified text somewhere inside, possibly in a child or a descendant elements
   //await allOptions.filter({hasText:'choice 6 2 2'}).locator('input[type="checkbox"]').check();

   //hasNotText: find options excluding specific text: choice 6 2 2
   let remainingOptions:Number=await allOptions.filter({hasNotText:'choice 6 2 2'}).count();
   console.log("Excluding 6 2 2 option remaining options are: "+remainingOptions);//14

   //has:Locator and hasNot works with child/decedant node

  await page.waitForTimeout(2000);
  //has:Locator and hasNot works with child/decedant node
//find all span tag from parent li: <li><span> text </span></li>
 let parentOptions=page.locator("(//div[@class='comboTreeDropDownContainer'])[1]//li");//15
 let childNodes=parentOptions.filter({has:page.locator("span.comboTreeItemTitle")});
 console.log("From li tag parent total childs are: "+await childNodes.count());//15


//hasNot:Locator
//find from dropdown all the li tags where ul is not available as child(3 li with ul)
//Matches elements that do not contain an element that matches an inner locator.
// let totalchilds=await parentOptions.filter({hasNot:page.locator("//ul")}).count();
// console.log("Excluding li with ul from 15 li: "+totalchilds);//12

//Multiple selection
// await allOptions.filter({hasText:'choice 2'}).first().click();
// await allOptions.filter({hasText:'choice 4'}).click();
// await allOptions.filter({hasText:'choice 5'}).click();

//let allChoices:string[]=['choice 2','choice 4','choice 5','choice 6 2 2'];

//for(let i of allChoices)
//{
    //await allOptions.filter({hasText:i}).first().click();
//}


await page.waitForTimeout(2000);


})