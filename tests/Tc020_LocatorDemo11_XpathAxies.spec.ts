import{test,expect} from "@playwright/test"

test("Test for XpathAxies locators", async({page})=>{

     await page.goto("https://testautomationpractice.blogspot.com/");

     //scroll webpage till the element
     await page.locator("//h2[text()='Static Web Table']").scrollIntoViewIfNeeded();

     //highlight the ancestor node
     await page.locator("//td[text()='Master In Selenium']//ancestor::tbody").highlight();

     //highlight the parent of Master in Selenium
     await page.locator("//td[text()='Master In Selenium']//parent::tr").highlight();

     //hightlight parent of  master in selenium element 
     let allchilds:number= await page.locator("//table[@name='BookTable']//tr[5]/child::td").count();
     console.log("no. of child rows: "+allchilds)

     //get number of row count before Master in Selenium element
     console.log(await page.locator("//td[text()='Master In Selenium']//preceding::tr").count())

    //get the text of all follwoing-sibling of Master in selenium element
    let allSiblingsText:string[]=await page.locator("//td[text()='Master In Selenium']/following-sibling::td").allInnerTexts()
    console.log(allSiblingsText)

    await page.waitForTimeout(2000);


})