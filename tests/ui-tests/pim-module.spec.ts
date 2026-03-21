import {test,expect} from "../../fixtures/hooks-fixtures";
import pimModuleData from "../../data/ui-data/pim-module-data.json"; 
test('[PIM]Verify that a new employee is succesfully created under the PIM Module]',{
    tag:['@UI','@UAT','@Dev']
}, async ({gotoUrl, leftNavigationPage, pimPage}) => {

    await test.step("open PIM Module",async() => {
        await leftNavigationPage.openPimModule();
    }) 
    await test.step("add new employee",async() => {
    await pimPage.addNewEmployee(pimModuleData.first_name,pimModuleData.middle_name,pimModuleData.last_name,pimModuleData.Employee_ID);
    await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimModuleData.first_name} ${pimModuleData.middle_name}`)
    })
})
