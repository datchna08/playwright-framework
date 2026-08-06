exports.ForgotPassword = 
class ForgotPassword{
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page){
        this.page = page
        this.forgotBtn = page.getByRole('heading',{name:'Forgot your password?'})
        this.passwordInput = page.getByPlaceholder('Username')
        this.resetBtn = page.getByRole('button',{name:'Reset Password'})
    }
    async forgotPasswordNagivation(){
        await this.forgotBtn.click()
    }
    async resetPassword(username){
        await this.passwordInput.fill(username)
        await this.resetBtn.click()
    }
}