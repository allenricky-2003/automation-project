
import { Page, Locator } from "@playwright/test";

export class productpage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    getproduct(productName: string): Locator {
        return this.page.locator('.inventory_item')
            .filter({ hasText: productName });
    }

    getproductimage(productid: string): Locator {
        return this.page.locator(`[data-test="inventory-item-${productid}-img"]`);
    }

    getproductprice(price: string): Locator {
        return this.page.getByText(price, { exact: true });
    }

    getaddtocart(productid: string): Locator {
        return this.page.locator(`[data-test="add-to-cart-${productid}"]`);
    }

     carticon(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

    async openproductpage() {
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }

    async addproduct(productid: string) {
        await this.getaddtocart(productid).click();
    }

    async opencart() {
        await this.carticon().click();
    }
}
