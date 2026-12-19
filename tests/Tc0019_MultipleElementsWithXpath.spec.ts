import {test,expect,Locator } from "@playwright/test";
import { only } from "node:test";

test("Test for Footer List Text Automation", async({page})=>{
    await page.goto("https://www.freshworks.com/")

    //all footer links
  let allFooterLinks:string[]=  await page.locator("//footer//ul//a").allInnerTexts();
  console.log("Total Footer Links: "+allFooterLinks.length);

  for (let link of allFooterLinks)
  {
    console.log(link)
  }


})

test.only("Test for Footer Links Text Automation", async({page})=>{

    await page.goto("https://www.freshworks.com/");

    //all footer links
  let allFooterLinks:Locator[]=  await page.locator("//footer//ul//a").all();
 
  for (let linkEle of allFooterLinks)
  {
    console.log('Text is: ', await linkEle.innerText())

    //Return matching element's attribute value
    console.log('href value is: ', await linkEle.getAttribute('href'))
  }


})

