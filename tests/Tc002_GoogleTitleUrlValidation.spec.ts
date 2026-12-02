//start test runner
import {test} from "@playwright/test";
import { log } from "node:console";

test("Test for google title & URL validation", async({page})=>{

    //open application
    await page.goto("https://www.google.com")

    //get the title of application: titile():promise<string>
    let appTitle:string=await page.title();
    console.log("Application title is"+appTitle);
})