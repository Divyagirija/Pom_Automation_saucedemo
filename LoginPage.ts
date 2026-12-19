import {Page} from '@playwright/test';


 export class LoginPage{
    page:Page;
    constructor(page:Page){
        this.page=page;
    }
    async login(userName:string,passWord:string){
        await this.page.goto("https://www.saucedemo.com/");
    await this.page.getByPlaceholder("Username").fill(userName);
     await this.page.getByPlaceholder("Password").fill(passWord);
     await this.page.getByRole("button",{name:"Login"}).click();


    }
}
