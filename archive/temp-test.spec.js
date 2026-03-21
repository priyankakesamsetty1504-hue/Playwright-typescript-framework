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
const hooks_fixtures_1 = require("../fixtures/hooks-fixtures");
const test_1 = require("@playwright/test");
// test.beforeEach('Before each hook', async ({loginPage}) => {
//     await loginPage.gotoOrangeHRM();
// })
// test.afterEach('After each hook', async ({userPage}) => {
//     await userPage.logout();
// })
(0, hooks_fixtures_1.test)('temp test1', (_a) => __awaiter(void 0, [_a], void 0, function* ({ page, gotoUrl }) {
    //const commonUtils = new CommonUtils();
    //commonUtils.encryptData("admin123");
    // const decryptedUserName=CommonUtils.decryptData(process.env.USER_NAME!);
    // const decryptedPassword=CommonUtils.decryptData(process.env.PASSWORD!);
    //await loginPage.gotoOrangeHRM();
    //await loginPage.loginOrangeHRM(decryptedUserName, decryptedPassword);
    console.log(yield page.title());
}));
(0, hooks_fixtures_1.test)('temp test2', (_a) => __awaiter(void 0, [_a], void 0, function* ({ page, gotoUrl }) {
    //await loginPage.gotoOrangeHRM();
    yield (0, test_1.expect)(page).toHaveTitle('OrangeHRM');
}));
(0, hooks_fixtures_1.test)('temp test3', (_a) => __awaiter(void 0, [_a], void 0, function* ({ page, gotoUrl, logout }) {
    //await loginPage.gotoOrangeHRM();
    yield (0, test_1.expect)(page).toHaveTitle('OrangeHRM');
}));
