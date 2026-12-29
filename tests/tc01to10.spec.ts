
import { test, expect } from "@playwright/test";
import { Loginpage } from "../pages/loginpage";
import { productpage } from "../pages/productpage";
import { CartPage } from "../pages/cartpage";
import { checkoutpage } from "../pages/checkoutpage";

let login: Loginpage;
let product: productpage;
let cart: CartPage;
let checkout: checkoutpage;

test.describe('ui test tc01 to 10', () => {

    test.beforeEach(async ({ page }) => {
        login = new Loginpage(page);
        product = new productpage(page);
        cart = new CartPage(page);
        checkout = new checkoutpage(page);
    });

    
    test('TC_UI_001', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(
            'https://www.saucedemo.com/inventory.html'
        );
    });

    
    test('TC_UI_002', async ({ page }) => {
        await login.openloginpage();
        await login.login('wronguser', 'wrongpassword');
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');
    });

    
    test('TC_UI_003', async ({ page }) => {
        await login.openloginpage();
        await login.onlylogbut();
        await expect(page.locator('[data-test="error"]'))
            .toContainText('Username is required');
    });

    
    test('TC_UI_004', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await login.logout();
        await expect(page).toHaveURL(
            'https://www.saucedemo.com/'
        );
    });

    
    test('TC_UI_005', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await expect(product.getproduct('Sauce Labs Backpack')).toBeVisible();
        await expect(product.getproduct('Sauce Labs Bike Light')).toBeVisible();
        await expect(product.getproduct('Sauce Labs Bolt T-Shirt')).toBeVisible();
    });

    
    test('TC_UI_006', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await expect(product.getproductprice('$29.99').first()).toBeVisible();
        await expect(product.getproductprice('$9.99').first()).toBeVisible();
        await expect(product.getproductprice('$15.99').first()).toBeVisible();
    });

    
    test('TC_UI_007', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await product.addproduct('sauce-labs-backpack');
        await product.opencart();
        await expect(page).toHaveURL(
            'https://www.saucedemo.com/cart.html'
        );
        await expect(cart.cartrow()).toHaveCount(1);
        await expect(cart.getcartproduct('Sauce Labs Backpack')).toBeVisible();
    });

    
    test('TC_UI_008', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await product.addproduct('sauce-labs-backpack');
        await product.opencart();
        await cart.removeproduct('sauce-labs-backpack');
        await expect(cart.cartrow()).toHaveCount(0);
    });


    test('TC_UI_009', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await product.addproduct('sauce-labs-backpack');
        await product.opencart();
        await expect(page).toHaveURL(
            'https://www.saucedemo.com/cart.html'
        );
        await expect(cart.cartrow()).toBeVisible();
    });

    
    test('TC_UI_010', async ({ page }) => {
        await login.openloginpage();
        await login.login('standard_user', 'secret_sauce');
        await product.addproduct('sauce-labs-backpack');
        await product.opencart();
        await cart.checkout();
        await expect(page).toHaveURL(
            'https://www.saucedemo.com/checkout-step-one.html'
        );
        await checkout.continuecheckout();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await expect(page.locator('[data-test="error"]'))
            .toContainText('First Name is required');
    });
    

});
