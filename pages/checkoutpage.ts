
import { Page, Locator } from "@playwright/test";

export class checkoutpage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    getinput(testId: string): Locator {
        return this.page.locator(`[data-test="${testId}"]`);
    }

    async opencheckoutpage() {
        await this.page.goto('https://www.saucedemo.com/checkout-step-one.html');
    }

    async customername(first: string, last: string) {
        await this.getinput('firstName').fill(first);
        await this.getinput('lastName').fill(last);
    }

    async pincodefill(pin: string) {
        await this.getinput('postalCode').fill(pin);
    }

    async continuecheckout() {
        await this.getinput('continue').click();
    }

    async paymentclick() {
        await this.getinput('finish').click();
    }

    async backhome() {
        await this.getinput('back-to-products').click();
    }
}
