import { Page } from "@playwright/test";


export async function scrollDown(page:Page)
{
      await page.evaluate(()=>{
            window.scrollTo(0,document.body.scrollHeight);
        })
}


export async function scrollUp(page:Page)
{
    await page.evaluate(()=>{
           window.scrollTo(0,0);
        })
}