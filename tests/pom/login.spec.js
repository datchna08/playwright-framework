const {test,expect} = require('@playwright/test')
const loginData = require('../../test-data/loginData.json')
const {LoginPage} = require('../../pages/LoginPage.js')
const{ForgotPassword} = require('../../pages/ForgotPasswordPage.js')
test('Verify Forgot Password Functionality',async({page})=>{
    const loginPage = new LoginPage(page);
    const forgotPassword = new ForgotPassword(page)
    await loginPage.navigation();
    await expect(page.getByRole('heading',{name:'Login'})).toBeVisible()
    await forgotPassword.forgotPasswordNagivation()
    await expect(page.getByRole('heading',{name:'Reset Password'})).toBeVisible()
    await forgotPassword.resetBtn(loginData.username)
    await expect(page.getByRole('heading',{name:'Reset Password link sent successfully'})).toBeVisible()
})