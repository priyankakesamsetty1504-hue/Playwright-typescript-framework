import { Locator, Page } from "@playwright/test";
export class LoginPage {
    readonly page: Page
    readonly loginButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly invalidCredentialsErrorPopup: Locator;
    
constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.invalidCredentialsErrorPopup = page.getByText('Invalid credentials');
    this.loginButton = page.getByRole('button', { name: 'Login' });
}
    async   gotoOrangeHRM() {
     await this.page.goto(`${process.env.Base_URL}web/index.php/auth/login`);
}
async loginOrangeHRM(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
}
}
