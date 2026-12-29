
import { Page, Locator } from "@playwright/test";

export class CartPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    getaddtocart(productId: string): Locator {
        return this.page.locator(`[data-test="add-to-cart-${productId}"]`);
    }

    getremovefromcart(productId: string): Locator {
        return this.page.locator(`[data-test="remove-${productId}"]`);
    }

     carticon(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

     checkoutbutton(): Locator {
        return this.page.locator('[data-test="checkout"]');
    }

    getcartproduct(productname: string): Locator {
        return this.page.locator('.cart_item')
            .filter({ hasText: productname });
    }

     cartrow(): Locator {
        return this.page.locator('.cart_item');
    }

    
    async opencartpage() {
        await this.page.goto('https://www.saucedemo.com/cart.html');
    }

    async openproductpage() {
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }

    async addproduct(productId: string) {
        await this.getaddtocart(productId).click();
    }

    async removeproduct(productId: string) {
        await this.getremovefromcart(productId).click();
    }

    async checkout() {
        await this.checkoutbutton().click();
    }
}
