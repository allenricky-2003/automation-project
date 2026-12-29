import { test, expect } from "playwright/test";
import Axebuilder from '@axe-core/playwright';
import { Loginpage } from "../pages/loginpage";


test.describe('accesablitytest', () => {
  let login: Loginpage;

  test.beforeEach('logim', async ({ page }) => {
    login = new Loginpage(page);
  })
  test('accesablitytest01', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    const access = await new Axebuilder({ page }).analyze()
    expect(access.violations).toEqual([]);


  })


  test('accesablitytest02', async ({ page }) => {
    await login.openloginpage();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    const access = await new Axebuilder({ page }).analyze()
    expect(access.violations).toEqual([]);
  })

})