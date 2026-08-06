const{expect} = require('@playwright/test')
exports.PimPage = 
class PimPage{
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.dashboardHeading = page.getByRole('heading',{name:'Dashboard'})
        this.pimIcon = page.getByRole('link',{name:'PIM'})
        this.pimPage =page.getByRole('heading',{name:'PIM'})
        this.employeeName = page.getByPlaceholder('Type for hints...').first()
        this.employeeList = page.locator('.oxd-autocomplete-option').first()
       this.searchBtn = page.getByRole('button',{name:'Search'})
    }
    async pimNavigation(){
        await expect(this.dashboardHeading).toBeVisible()
        await this.pimIcon.click()
        await expect(this.pimPage).toBeVisible()
    }
    async employeeList(employeename){
        await this.employeeName.fill(employeename)
        await this.employeeList.click()
    }
    async search(){
        await this.searchBtn.click()
    }
}