import {expect, test} from "../../fixtures/hooks-fixtures";
import loginModuleData from "../../data/ui-data/login-module-data.json";
import CommonUtils from "../../utils/common-util";
import fs from "fs";
test.use({storageState:{
    cookies:[],
    origins:[],
}})

test('[Login] Verify that the user cannot log in with an invalid password.',{
    tag:['@UI','@UAT'],
    annotation:{type:'Test Case Link',
                description:'https://example.com/test-case-123'
    }
}, async({gotoUrl,loginPage,CommonUtils }) =>{
    const userName=CommonUtils.decryptData(process.env. USER_NAME!);
    await loginPage.loginOrangeHRM(userName, loginModuleData.wrong_password);
   await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.Invalid_credentials_text);
    await expect (loginPage.usernameInput).toBeVisible();
    })
test.describe("Invalid Login tests",{
    tag:'@InvalidLogin',
    annotation:{
        type:'story link',
        description:'https://example.com/story-789'
    }
},()=>{
test('[Login] verify that the user cannot log in with an invalid username',{
    tag:['@UI','@UAT'],
    annotation:{
        type:'Bug',
        description:'https://example.com/bug-456'
    }
}, async({gotoUrl,loginPage,CommonUtils}) =>{
     const password=CommonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginOrangeHRM(loginModuleData.wrong_username, password);
    await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.Invalid_credentials_text);
    await expect (loginPage.usernameInput).toBeVisible();   
})
test('[Login] verify that the user cannot log in with both invalid username and password',{
    tag:['@UI','@Dev']
}, async({gotoUrl,loginPage}) =>{
    await loginPage.loginOrangeHRM(loginModuleData.wrong_username, loginModuleData.wrong_password);
    await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.Invalid_credentials_text);
    await expect (loginPage.usernameInput).toBeVisible();   
});
test('[Login] Verify that user can login with valid username and password',{
    tag:['@VISUAL','@UAT'],annotation:{
        type:'Test Case Link',
        description:'https://example.com/test-case-789'
    }
}, async({gotoUrl,loginPage,CommonUtils,leftNavigationPage}) =>{
    const userName=CommonUtils.decryptData(process.env.USER_NAME!);
    const password=CommonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginOrangeHRM(userName, password);
    await expect(leftNavigationPage.page.locator('.oxd-loading-spinner')).toBeHidden();
    await expect(leftNavigationPage.OrangeHRMLogo).toBeVisible();
    console.log("Before screenshot");
    await expect(leftNavigationPage.OrangeHRMLogo).toHaveScreenshot('OrangeHRMBrandLogo.png');
    console.log("After screenshot");
    await expect(leftNavigationPage.leftNavigationPanel).toHaveScreenshot('LeftNavigationPanel.png');
// const actual = await leftNavigationPage.OrangeHRMLogo.screenshot();
// const expected = fs.readFileSync('tests/Snapshots/orangeHRMHome.png');
// expect(actual).toEqual(expected);
});
});
