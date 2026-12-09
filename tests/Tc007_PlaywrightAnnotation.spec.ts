/*
Annotation are rules
=========================
1. only
test.only()    test level
test.describe.only()    suite level: Test suite is collection of test cases

2. skip
==============
test.skip()    test level
test.describe.skip()    suite level
*/

import {test,expect} from "@playwright/test"


test("Test for Google App",async({page})=>{

    await page.goto("https://www.google.com")
    console.log("Application title is: "+await page.title());

})

test("Test for facebook App",async({page})=>{

    await page.goto("https://www.facebook.com")
    console.log("Application title is: "+await page.title());

})
test.skip("Test for Amazon App",async({page})=>{

    await page.goto("https://www.Amazon.com")
    console.log("Application title is: "+await page.title());

})

test.only("Test for goto()",async({page})=>{

    //waituntil?:"load"|"domcontentloaded"|"commit"|"undefined";

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",{timeout:10000,waitUntil: 'domcontentloaded'});

    //returns when the required load state has been reached
    page.waitForLoadState('domcontentloaded')

    await page.waitForTimeout(20000)
    

})