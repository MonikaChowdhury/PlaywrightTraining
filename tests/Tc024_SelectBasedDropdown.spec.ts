import {test,expect} from "@playwright/test"
import { scrollDown } from "./generics/WebElementsUtil";


test("Test for Formy page dropdown",async({page})=>{

    await page.goto("https://formy-project.herokuapp.com/form");

    //scrolldown
    await  scrollDown(page);

    //with visible text
    await page.getByRole('combobox',{name:'Years of experience'}).selectOption("10+");

        await page.waitForTimeout(1000);

    //with label
     await page.getByRole('combobox',{name:'Years of experience'}).selectOption({label:'0-1'});

     await page.waitForTimeout(1000);
    //with value
    await page.getByRole('combobox',{name:'Years of experience'}).selectOption({value:'3'});
    await page.waitForTimeout(1000);

    //with index: 0 based index
    await page.getByRole('combobox',{name:'Years of experience'}).selectOption({index:2})


    await page.waitForTimeout(2000);
})

test("test for multiple selection automation",async({page})=>{
    await page.goto("https://selenium08.blogspot.com/2019/11/dropdown.html");

    await page.getByText("Labels:").scrollIntoViewIfNeeded();
    await page.locator("//select[@name='Month']").selectOption(["April","June","July"]);
    await page.waitForTimeout(2000);

})
