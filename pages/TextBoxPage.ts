import { Page, Locator } from '@playwright/test';
export class TextBoxPage {
    readonly page: Page;
    readonly txtFullName: Locator;
    readonly txtEmail: Locator;
    readonly txtCurrentAddress: Locator;
    readonly txtPermanentAddress: Locator;
    readonly btnSubmit: Locator;
    readonly lbFullName: Locator;
    readonly lbEmail: Locator;
    readonly lbCurrentAddress: Locator;
    readonly lbPermanentAddress: Locator;
    constructor(page: Page) {
        this.page = page;
        this.txtFullName = page.locator('#userName');
        this.txtEmail = page.locator('#userEmail');
        this.txtCurrentAddress = page.locator('#currentAddress');
        this.txtPermanentAddress = page.locator('#permanentAddress');
        this.btnSubmit = page.locator('#submit');
        this.lbFullName = page.locator('#name');
        this.lbEmail = page.locator('#email');
        this.lbCurrentAddress = page.locator('xpath=//p[@id="currentAddress"]');
        this.lbPermanentAddress = page.locator('xpath=//p[@id="permanentAddress"]');
    }

    inputData(name: string, email: string, currentAddress: string, permanentAddress: string) {
        this.txtFullName.fill(name);
        this.txtEmail.fill(email);
        this.txtCurrentAddress.fill(currentAddress);
        this.txtPermanentAddress.fill(permanentAddress);
        this.btnSubmit.click();
    }

    verifyData(name: string, email: string, currentAddress: string, permanentAddress: string) {
    // let fullName : string = this.lbFullName.textContent();
    // const actualName = fullName.split(':')[1].trim();
    // let emailText : string = this.lbEmail.textContent();

        
}
    getActualOutput(outputLocator: Locator) : Promise<string> {
        let originalString : string = outputLocator.textContent();
        let result : string = "";
        result = originalString.split(':')[1].trim();
        return result;
        

    } 
}