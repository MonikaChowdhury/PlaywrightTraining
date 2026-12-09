import {test,expect,Locator} from "@playwright/test";

test("Test for Different strategies to identify element",async({page})=>{

    //open application
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");



     //strategy2: IdentifyElement + Perform action on it

     //assertion
    // await expect(page.locator("#input-email")).toBeVisible();
    //  await expect(page.locator("#input-email")).toBeEditable();
    //  await expect(page.locator("#input-email")).toBeEnabled();
     await page.locator("#input-email").fill("test123@gmail.com");
    


    
    //strategy1: Identify element + store that element + then perform validation + perform action
    const emailIdEle:Locator=page.locator("#input-email");

    //validation
    console.log("Is Email Id element visible?: "+await emailIdEle.isVisible());//true
    console.log("I Email Id element enabled?: "+await emailIdEle.isEnabled());//true
    console.log("I Email Id element editable?: "+await emailIdEle.isEditable());//true
    console.log("I Email Id element hidden?: "+await emailIdEle.isHidden());//false
    console.log("I Email Id element disabled?: "+await emailIdEle.isDisabled());//false

        //perform action
        await emailIdEle.fill("test123@gmail.com");



    await page.waitForTimeout(2000);


   

})