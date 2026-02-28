import { Locator, Page } from "@playwright/test";
export class PimPage{
    readonly page: Page;
    readonly addPimButton: Locator;
    readonly firstNameTextBox:Locator;
    readonly middleNameTextBox:Locator;
    readonly lastNameTextBox:Locator;
    readonly employeeidTextBox:Locator;
    readonly saveButton:Locator;
    readonly newEmployeeNameHeading:Locator;   
    constructor(page: Page) {
        this.page = page;
        this.addPimButton = page.getByRole('button', { name: 'Add' });
        this.firstNameTextBox = page.getByRole('textbox', { name: 'First Name' });
        this.middleNameTextBox = page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameTextBox = page.getByRole('textbox', { name: 'Last Name' });
        this.employeeidTextBox = page.getByRole('textbox').nth(4);
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.newEmployeeNameHeading = page.locator('.orangehrm-edit-employee-name');
    }
    async addNewEmployee(firstName: string, lastName: string, middleName: string, employeeId: string) {
        await this.addPimButton.click();
        await this.firstNameTextBox.fill(firstName);
        await this.middleNameTextBox.fill(middleName);
        await this.lastNameTextBox.fill(lastName);
        await this.employeeidTextBox.fill(employeeId);
        await this.saveButton.click();
    }
}