import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {
    readonly url = 'https://metrobi.com/register-v3/';

    readonly nameInput = this.page.locator('input#full_name');
    readonly emailInput = this.page.locator('input#email');
    readonly phoneInput = this.page.locator('input#phone');
    readonly companyInput = this.page.locator('input#companyname');
    readonly createAccountButton = this.page.locator('input#submit-button');

    // Options at the top
    readonly senderOption = this.page.locator('text=Create a sender account');
    readonly driverOption = this.page.locator('text=Become a Driver');

    async navigateToRegister() {
        await this.page.goto(this.url);
    }

    async fillRegistrationForm(name: string, email: string, phone: string, company: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);
        await this.companyInput.fill(company);
    }

    async submit() {
        await this.createAccountButton.click();
    }
}
