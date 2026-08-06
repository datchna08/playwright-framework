const{expect} = require('@playwright/test')
exports.LeavePage = 
class LeavePage{
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page){
        this.page = page
        this.leaveMenu = page.getByRole('link',{name:'Leave'})
        this.leaveListMenu = page.getByRole('link',{name:'Leave List'})
        this.employeeNameTextbox = page.getByPlaceholder('Type for hints...')
        this.employeeSuggestion = page.locator('.oxd-autocomplete-option span').first()
        this.leaveStatus = page.locator('.oxd-select-text-input').first()
        this.leaveStatusSuggestion = page.locator('.oxd-select-option span')
        this.leaveType = page.locator('.oxd-select-text-input').nth(1)
        this.leaveTypeSuggestion = page.locator('.oxd-select-option span')
        this.fromDateCalendar = page.getByPlaceholder('yyyy-dd-mm').first()
        this.toDataCalendar = page.getByPlaceholder('yyyy-dd-mm').nth(1)
        this.searchBtn = page.getByRole('button',{name:'Search'})

    }
    async openLeaveModule(){
        await this.leaveMenu.click()
    }
    async openLeaveList(){
        await expect(this.page).toHaveURL(/viewLeaveList/)
        await this.leaveListMenu.click()
    }
    async enterEmployeeName(employeeName){
        await this.employeeNameTextbox.fill(employeeName)
        await this.employeeSuggestion.click()
        // await expect(this.employeeNameTextbox).toContainText(employeeName)
    }
    async SelectLeaveStatus(leaveStatus){
        await this.leaveStatus.click()
        await expect(this.leaveStatusSuggestion.first()).toBeVisible()
        await this.leaveStatusSuggestion.filter({hasText:leaveStatus}).click()
    }
    async selectLeaveType(leaveType){
        await this.leaveType.click()
        await expect(this.leaveTypeSuggestion.first()).toBeVisible()
        await this.leaveTypeSuggestion.filter({hasText:leaveType}).click()
    }

    async selectFromDate(fromDate){
        await this.fromDateCalendar.fill(fromDate)
    }
    async selectToDate(toDate){
        await this.toDataCalendar.fill(toDate)
    }
    async search(){
        await this.searchBtn.click()
    }
}