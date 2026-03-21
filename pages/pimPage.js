"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PimPage = void 0;
class PimPage {
    constructor(page) {
        this.page = page;
        this.addPimButton = page.getByRole('button', { name: 'Add' });
        this.firstNameTextBox = page.getByRole('textbox', { name: 'First Name' });
        this.middleNameTextBox = page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameTextBox = page.getByRole('textbox', { name: 'Last Name' });
        this.employeeidTextBox = page.getByRole('textbox').nth(4);
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.newEmployeeNameHeading = page.locator('.orangehrm-edit-employee-name');
    }
    addNewEmployee(firstName, lastName, middleName, employeeId) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.addPimButton.click();
            yield this.firstNameTextBox.fill(firstName);
            yield this.middleNameTextBox.fill(middleName);
            yield this.lastNameTextBox.fill(lastName);
            yield this.employeeidTextBox.fill(employeeId);
            yield this.saveButton.click();
        });
    }
}
exports.PimPage = PimPage;
