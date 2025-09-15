import { test } from "@playwright/test";
import { FormPage } from "../pages/formPage";
import { readExcel } from "../utils/readexcel";

const formData = readExcel("test-data/formData.xlsx", "Sheet1");

formData.forEach((row: any) => {
  test(`fill form for ${row.FirstName} ${row.LastName}`, async ({ page }) => {
    const formPage = new FormPage(page);

    await formPage.gotoFormpage();
    await formPage.fillName(row.firstName, row.lastName);
    await formPage.emailAddress(row.Email);
    await formPage.selectgender();
    await formPage.mobile(row.Mobile.toString());
    await formPage.setdob("21", "May", "1995");
    await formPage.fillsubject("science");
    await formPage.selecthobbies();
    await formPage.uploadpiture("tests/test-data/sample.png");
    await formPage.fillAddress(row.Address);
    await formPage.submitform();
    await formPage.verify(row.FirstName, row.LastName);

    console.log(formData);
  });
});
