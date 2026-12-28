
import {test, expect} from "@playwright/test"

test("Test for getByRole() as Playwright builtinlocator", async ({page})=>{

    /*
    -when locating by role, you should usually pass the accessible name as well, so that the locator pinpoints the exact element.
    -Allows locating elements by their ARIA role, ARIA attributes and accessible name
    */

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login")

    //heading role
    let heading1:string=await page.getByRole('heading',{name:'Returning Customer',level:2}).innerText();
    console.log("heading is: "+heading1)

    //email:textbox role
    await page.getByRole('textbox',{name:'E-Mail Address'}).fill("test123@gmail.com")
    
    //password:textbox
    await page.getByRole('textbox',{name:'Password'}).fill("test123");

    //Register:link
    await page.getByRole('link',{name:"Register"}).click();
    let RegisterPageHeading: string = await page.getByRole('heading', {name:'Register Account', level:1}).innerText();
  console.log(await expect(page.getByRole('heading', {name:'Register Account', level:1})).toHaveText("Register Account"));
   
   //yes radio
   await page.getByRole('radio',{name:"Yes"}).check();

   //checkbox
   await page.getByRole('checkbox',{name:""}).check();
  await page.waitForTimeout(2000)
  
})

test("test for BuiltIn Locators",async({page})=>{

    await page.goto("https://automationplayground.com/crm/");

    //Sign In: getByText():based on visible text
    await page.getByText("Sign In").click();

    //email : getByPlaceholder()
    await page.getByPlaceholder("Enter email").fill("test@gmail.com")

    //password: getByLabel()
    await page.getByLabel("Password").fill("test123");

    await page.getByLabel("Remember me").check();

   //submit:getByRole()
    await page.getByRole('button',{name:'Submit'}).click();

      await page.waitForTimeout(2000);

})
test("Test for getByAltText() ",async({page})=>{

    //Allows locating elements by their alt text.
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //alt="company-branding"

    await page.getByAltText("company-branding").highlight();

    await page.waitForTimeout(2000);
})
test("Test for getByTitle()",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?");

    //title="MacBook"
    await page.getByTitle("MacBook").click();

    await page.locator("div#content ul.list-unstyled").first().waitFor({state:'visible'});

    //details
    let allData:string[]=await page.locator("div#content ul.list-unstyled").allInnerTexts();
    console.log(allData);

    console.log("------");

    allData.forEach((data)=>{
        console.log(data);
        
    })
    

})
test("Test for getByTestId()",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.locator("#testid-locators").scrollIntoViewIfNeeded();

    //data-testid="profile-email"
    let emailText:string=await page.getByTestId("profile-email").innerText();

    console.log("Email id is: "+emailText);
    
await page.waitForTimeout(2000);
})