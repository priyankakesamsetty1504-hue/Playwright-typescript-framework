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
exports.LeftNavigationPage = void 0;
class LeftNavigationPage {
    constructor(page) {
        this.page = page;
        this.pimLink = page.getByRole('link', { name: 'PIM' });
        this.OrangeHRMLogo = page.locator("img[alt='client brand banner']");
        this.leftNavigationPanel = page.locator('div.oxd-sidepanel-body');
    }
    openPimModule() {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.pimLink.click();
        });
    }
}
exports.LeftNavigationPage = LeftNavigationPage;
