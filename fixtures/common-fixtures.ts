import {test as baseTest} from "../fixtures/pom-fixtures";
import CommonUtils from "../utils/common-util";
import CommonApiUtils from "../utils/ai/commonAPIUtils";

type CommonFixtureType={
    CommonUtils: CommonUtils,
    commonAPIUtils:CommonApiUtils

}

export const test = baseTest.extend<CommonFixtureType>({
    CommonUtils: async ({}, use) => {
        await use(new CommonUtils());
    },
    commonAPIUtils:async({request},use)=>{
        await use(new CommonApiUtils(request));
    }
})