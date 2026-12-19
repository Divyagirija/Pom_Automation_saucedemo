import {test,expect} from '@playwright/test';
import { LoginPage } from '../page/LoginPage';
import { ProductCheckout } from '../page/ProductCheckout';
 test("saucedemo LoginPage",async({page})=>{

     const loginPage=new LoginPage(page);
   await loginPage.login("standard_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
     const productList=new ProductCheckout(page);
      await productList.productCheck();

})