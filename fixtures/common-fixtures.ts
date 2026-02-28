import {test as baseTest} from "../fixtures/pom-fixtures";
import CommonUtils from "../utils/common-util";

type CommonFixtureType={
    CommonUtils: CommonUtils;

}

export const test = baseTest.extend<CommonFixtureType>({
    CommonUtils: async ({}, use) => {
        await use(new CommonUtils());
    }
})