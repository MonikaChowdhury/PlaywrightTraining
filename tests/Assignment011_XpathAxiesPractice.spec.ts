import { expect, test } from "@playwright/test";

test("XpathAxies Practice test",async({page})=>{

   await page.goto("https://testautomationpractice.blogspot.com/")

   //scroll to the table
   await page.locator("//h2[text()='Dynamic Web Table']").scrollIntoViewIfNeeded;

   //ancestor of Internet Explorar in the table
   await page.locator("//td[text()='Internet Explorer']//ancestor::tbody").highlight();

   //Hightlight parent of Internet Exploror
   await page.locator("//td[text()='Internet Explorer']//parent::tr").highlight();

   //count child of Internet Exploraror
   console.log(await page.locator("//table[@id='taskTable']//tr[1]/child::th").count());
})