import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly emailInput = this.page.locator('input[name="emailAddress"]');
    readonly passwordInput = this.page.locator('input[name="password"]');
    readonly loginButton = this.page.locator('button:has-text("Sign in")');
    readonly forgotPasswordLink = this.page.locator('button:has-text("Forgot password?")');
    readonly joinForFreeButton = this.page.locator('button:has-text("Join for FREE")');
    readonly loginWithPhoneNumberButton = this.page.locator('button:has-text("Log in with phone number")');
    readonly errorMessage = this.page.locator('.MuiAlert-message');

    async login(email: string, pass: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(pass);
        await this.loginButton.click();
    }

    async clickJoinForFree() {
        await this.joinForFreeButton.click();
    }

    async clickForgotPassword() {
        await this.forgotPasswordLink.click();
    }
}
