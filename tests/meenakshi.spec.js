const{test, expect} = require("@playwright/test")
 
test("MF-4515: Types selection IC filters", async({page}) => {
    await page.goto("https://test.medifind.com/infusion-center/finder");
    await page.locator("css= #ac-location-filter")
        .fill("United States");
    await page.getByRole("option", {name: "United States ", exact: true}).click();
    await page.getByRole("button", {name: "Search", exact: true}).click();
 
    //Click on filters
    await page.locator("css= .SortingHeader_sort-container--filter-button__NbeHt").click();
    //     await page.locator("css*= .SortingHeader_sort-container--filter-button__NbeHt").click();
 
    //Click on types and select anyone of it
    const typesSection= page.locator('div[class*="FilterShared_filter__"]')
        .filter({ hasText: 'Types' })
        .locator('button[role="combobox"]');
    await typesSection.click();
    const freestandingInfusionCenter=
    //page.getByRole("option").filter({hasText: 'Freestanding Infusion Center'});
    page.locator('li[class*="Autocomplete-Select_menu-item__ST7qE Autocomplete-Select_clickable-menu-item__sBBgm"]').filter({hasText: "Freestanding Infusion Center"});
    await freestandingInfusionCenter.click();
 
    const homeInfusionService= page.locator(`li[class="Autocomplete-Select_menu-item__ST7qE Autocomplete-Select_clickable-menu-item__sBBgm"]`).filter({hasText: "Home Infusion Service"});
    await homeInfusionService.click();
 
    const HospitalOutpatientDepartment= page.locator('li[class="Autocomplete-Select_menu-item__ST7qE Autocomplete-Select_clickable-menu-item__sBBgm"]')
        .filter({hasText: "Hospital Outpatient Department"});
    await HospitalOutpatientDepartment.click();
   
    const PhysiciansOffice = page.locator('li[class="Autocomplete-Select_menu-item__ST7qE Autocomplete-Select_clickable-menu-item__sBBgm"]')
        .filter({hasText: "Physician's Office"});
    await PhysiciansOffice.click();
 
    //Click on infusion center button
    const InfusionCenterButton= page.locator(`span[class="Button_label__4FHaL Button_normal__4rQXo"]`)
        .filter({hasText: "infusion centers found"});
    await InfusionCenterButton.click();
 
 
 
 
})