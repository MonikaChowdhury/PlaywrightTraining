import {test,expect,Locator} from "@playwright/test"

test("Test for Get the list options with PlayWright filter()",async({page})=>{

   await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

   //Playwright filter() is not applicable for array
    //count():Returns the number of elements matching the locator.
  let alloption:Locator= await page.locator('div.list-group>a')
  console.log("Total Options are: "+await alloption.count())

  //need to finish this
})

test("Test for selecting footer link using filter()",async({page})=>{
await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

let allFooterLinks:Locator=await page.locator("footer a");
console.log("Total links in the footer are: "+await allFooterLinks.count());

allFooterLinks.filter({hasText:"Brands"}).click();

await page.waitForTimeout(2000)

})
