
import { Page, Locator } from "@playwright/test";

export class Loginpage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    getinput(testid: string): Locator {
        return this.page.locator(`[data-test="${testid}"]`);
    }

    async openloginpage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(user: string, pass: string) {
        await this.getinput('username').fill(user);
        await this.getinput('password').fill(pass);
        await this.getinput('login-button').click();
    }

    async logout() {
        await this.page.locator('#react-burger-menu-btn').click();
        await this.getinput('logout-sidebar-link').click();
    }

    async onlylogbut() {
        await this.getinput('login-button').click();
    }
}
