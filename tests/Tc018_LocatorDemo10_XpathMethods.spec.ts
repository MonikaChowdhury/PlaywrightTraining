import{test,expect} from "@playwright/test";

test("Test for all xpath methods with amazon application",async({page})=>{
   await page.goto("https://www.amazon.in/");

   //xpath with text()
   await page.locator("//a[text()='Mobiles']").click();

   //click on cart option: xpath with normalize-space()
   await page.locator("//span[normalize-space()='Cart']").last().click();

  let CartText:string= await page.locator("//h3[normalize-space()='Your Amazon Cart is empty']").innerText();
  console.log("Cart Text is: "+CartText);

  //contains(): search for product

  await page.locator("//input[contains(@id, 'searchtextbox')]").fill("iphone");
  await page.locator("//input[contains(@id, 'searchtextbox')]").press('Enter');

  await page.locator("//input[starts-with(@id, 'two')]").fill("watch")
  await page.locator("//input[starts-with(@id, 'two')]").press('Enter');

  await page.waitForTimeout(2000);

})