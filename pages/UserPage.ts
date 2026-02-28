import { Locator, Page } from "@playwright/test";

export class UserPage{
 readonly page:Page;
 readonly UserMenuButton : Locator;
 readonly logoutButton: Locator;  // This is a placeholder for the UserPage class. You can add locators and methods specific to the UserPage here.


constructor(page: Page) {
    this.page = page;
    this.UserMenuButton = page.locator('.oxd-userdropdown-name');
    this.logoutButton = page.getByRole('menuitem', { name: 'Logout' });
}
async logout() {
    await this.UserMenuButton.click();
    await this.logoutButton.click();
}
}