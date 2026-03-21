import {test} from '../../fixtures/common-fixtures';
import {expect} from '@playwright/test';
test('Global setup for Auto Login',async({page,loginPage,CommonUtils,dashboardPage})=>{
    locale: 'en-US';
    const decryptedUserName=CommonUtils.decryptData(process.env.USER_NAME!);
    const decryptedPassword=CommonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.gotoOrangeHRM();
    await loginPage.loginOrangeHRM(decryptedUserName, decryptedPassword);
    //await page.waitForLoadState('networkidle');
    await page.waitForURL(process.env.Base_URL!+'web/index.php/dashboard/index');
    await expect(dashboardPage.dashboardTitleText).toHaveText('Dashboard');
    await page.context().storageState({ 
        path: './playwright/.auth/auth.json' });
        
})