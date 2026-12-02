import { test, expect } from '@playwright/test';
import { TextBoxPage } from '../pages/TextBoxPage';

test ('Submit successfully', async ({ page }) => {
page.goto('/text-box');
let name:string = "John Doe";
let email:string = "johndoe@example.com";
let currentAddress:string = "123 Main St, Anytown, USA";
let permanentAddress:string = "456 Elm St, Othertown, USA";
let textBoxPage = new TextBoxPage(page);
textBoxPage.inputData(name, email, currentAddress, permanentAddress);

});

