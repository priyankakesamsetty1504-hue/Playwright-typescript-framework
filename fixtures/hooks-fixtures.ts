import { expect } from "playwright/test";
import { test as baseTest } from "./common-fixtures";

type HooksFixtureType = {
    gotoUrl : any;
    logout : any;

}
export const test = baseTest.extend<HooksFixtureType>({
    gotoUrl: async ({loginPage}: any, use: any) => {
        await loginPage.gotoOrangeHRM();
        await use();
    },
    logout: async ({userPage}: any, use: any) => {
        await use();
        await userPage.logout();
        
    }
})

export {expect} from "@playwright/test";