import { expect,Locator,test } from "@playwright/test";

test("Test for amazon application iwth CssSelector substring operators", async({page})=>{
    
    //navigate to www.amazon.com
    await page.goto("https://www.amazon.com/")

    //contains/includes *
   let searchEle:Locator= await page.locator("input[id*='searchtext']")
   await searchEle.fill("watch")
   await searchEle.press('Enter')

   //start-with ^: prefix value
   searchEle=await page.locator("input[id^='twotab']");

   //fill keyword and press enter
   searchEle.fill("Bag")
   searchEle.press('Enter')
   
   //end with $: suffix value
   searchEle= await page.locator("input[id$='box']")

   //fill keywork and press enter
   searchEle.fill("iphone");
   searchEle.press('Enter');

   //get current value from input search box: inputValue()
  let currentEnteredValue:string= await searchEle.inputValue(); 
  

  //assertion
  await expect(currentEnteredValue).toBe("iphone"); //autowait is not applicable as this is a generic assertion
  await expect(searchEle).toHaveValue("iphone"); //autowait is applicable
  console.log("Entered value for search box is: "+currentEnteredValue);

await page.waitForTimeout(2000);

})