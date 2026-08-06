exports.PracticeFormPage = 
class PracticeFormPage{
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page){
        this.page = page;
        this.firsnameInput = page.getByPlaceholder('First Name')
        this.lastnameInput = page.getByPlaceholder('Last Name')
        this.emailInput = page.getByPlaceholder('name@example.com')
        this.maleRadioBtn = page.locator('#gender-radio-1')
        this.mobileNumberInput = page.getByPlaceholder('Mobile Number')
    }
    async navigation(){
        await this.page.goto('https://demoqa.com/automation-practice-form')
    }
    async firstName(firstname){
        await this.firsnameInput.fill(firstname)
    }
    async lastName(lastname){
        await this.lastnameInput.fill(lastname)
    }
    async email(email){
        await this.emailInput.fill(email)
    }
    async mobileNumber(mobilenumber){
        await this.mobileNumberInput(mobilenumber)
    }
}