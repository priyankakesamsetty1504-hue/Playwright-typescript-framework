import { Locator, Page } from "playwright";

export class LeftNavigationPage {
    readonly page: Page;
    readonly pimLink : Locator;
    readonly OrangeHRMLogo: Locator;
    readonly leftNavigationPanel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimLink= page.getByRole('link', { name: 'PIM' }); 
        this.OrangeHRMLogo= page.locator("img[alt='client brand banner']");
        this.leftNavigationPanel = page.locator('div.oxd-sidepanel-body');
    }

    async openPimModule(){
        await this.pimLink.click();
    }
    
}