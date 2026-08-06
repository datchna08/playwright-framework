exports.LoginPage= 
class LoginPage{
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page){
        this.page = page
        this.usernameInput = page.getByPlaceholder('Username')
        this.passwordInput = page.getByPlaceholder('Password')
        this.loginBtn = page.getByRole('button',{name:'Login'})
    }
    async navigation(baseURL){
        await this.page.goto(baseURL)
    }
    async login(username,Password){
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(Password)
        await this.loginBtn.click()
    }
}