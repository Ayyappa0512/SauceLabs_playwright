import { LoginPge } from "../pages/loginPage";
import {test} from "@playwright/test";

test.describe("Verify Login functionality", ()=>{
    test.beforeEach('initialte the borwser', async ({page})=>{
        const loginPage = new LoginPge(page);
        await loginPage.nativateToSauceLabs();
        await loginPage.verifLandingPage('Swag Labs');
        console.log("Navigating to sauce demo page")
    })

    test('Verify successful Login', async ({page})=>{
        const loginPage = new LoginPge(page);
        await loginPage.login('standard_user','secret_sauce');
        await loginPage.verifyLogin('Swag Labs');
    })

    test('Verify unsuccessful login with invalid username', async ({page})=>{
        const loginPage = new LoginPge(page);
        await loginPage.login('standard_use','secret_sauce');
        await loginPage.verifyLoginErrorMessage('Epic sadface: Username and password do not match any user in this service');
        console.log('Login failed due to invalid username');
    })

    test('Verify unsuccessful login with invalid password', async ({page})=>{
        const loginPage = new LoginPge(page);
        await loginPage.login('standard_user','secret_sauc');
        await loginPage.verifyLoginErrorMessage('Epic sadface: Username and password do not match any user in this service');
        console.log('Login failed due to invalid password');
    })

    
    test('Verify unsuccessful login with invalid username and password', async ({page})=>{
        const loginPage = new LoginPge(page);
        await loginPage.login('standard_use','secret_sauc');
        await loginPage.verifyLoginErrorMessage('Epic sadface: Username and password do not match any user in this service');
        console.log('Login failed due to invalid username and password');
    })
})