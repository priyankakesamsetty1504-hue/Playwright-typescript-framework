
import CommonUtils from "../utils/common-util";
import {test} from "../fixtures/hooks-fixtures";
import { expect } from "@playwright/test";
import { UserPage } from "../pages/UserPage";
// test.beforeEach('Before each hook', async ({loginPage}) => {
//     await loginPage.gotoOrangeHRM();
// })
// test.afterEach('After each hook', async ({userPage}) => {
//     await userPage.logout();
// })
test('temp test1', async ({page ,gotoUrl}) => {

    //const commonUtils = new CommonUtils();
    //commonUtils.encryptData("admin123");
    // const decryptedUserName=CommonUtils.decryptData(process.env.USER_NAME!);
    // const decryptedPassword=CommonUtils.decryptData(process.env.PASSWORD!);


    //await loginPage.gotoOrangeHRM();
    //await loginPage.loginOrangeHRM(decryptedUserName, decryptedPassword);
    console.log(await page.title());
    
   
})

test('temp test2', async ({page, gotoUrl}) => {
    //await loginPage.gotoOrangeHRM();
    await expect(page).toHaveTitle('OrangeHRM');
})
test('temp test3', async ({page, gotoUrl,logout}) => {
    //await loginPage.gotoOrangeHRM();
    await expect(page).toHaveTitle('OrangeHRM');
})

 