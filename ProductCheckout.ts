import { Page,expect } from "@playwright/test";
export class ProductCheckout{
    page:Page
    constructor(page:Page){
        this.page=page;
    }
    async productCheck(){
await expect(this.page).toHaveTitle("Swag Labs");
await this.page.locator("#item_4_title_link").click();
await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");
await this.page.getByRole("button",{name:"Add to cart"}).click();
await this.page.locator(".shopping_cart_link").click();
await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html");
await this.page.getByRole("button",{name:"Checkout"}).click();
await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
await this.page.getByPlaceholder("First Name").fill("Divya");
await this.page.getByPlaceholder("Last Name").fill("Balamuralidharan");
await this.page.getByPlaceholder("Zip/Postal Code").fill("60001");
await this.page.locator(".submit-button").click();
await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
await this.page.getByRole("button",{name:"Finish"}).click();
await this.page.getByRole("button",{name:"Back Home"}).click();
    }
}