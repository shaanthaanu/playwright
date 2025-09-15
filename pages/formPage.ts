import {Page, expect} from "@playwright/test";

export class formPage{
    readonly page: Page;

    constructor(page:Page){
        this.page = page;
    }
    firstName = '#firstName';
    lastName = '#lastName';
    userEmail = '#userEmail';
    genderfemale = '#gender-radio-2';
    userNumber = '#userNumber';
    dob= '.react-datepicker';
    monthselect = '.react-datepicker__month-select';
    yearselect = '.react-datepicker__year-select';
    dateselect = '.react-datepicker__day react-datepicker__day--021';
    subject = '#subjectsContainer';
    hobbies = 'label[for="hobbies-checkbox-1"]';
    uploadpic = '#uploadPicture';
    address = '#currentAddress';
    submitbutton = '#submit';
    modelcontent = '.modal-content';

    async gotoFormpage(){
        await this.page.goto('https://demoqa.com/automation-practice-form');

    }
    async fillName(first: string, last: string){
        await this.page.fill(this.firstName, first);
        await this.page.fill(this.lastName, last);
    }

    async emailAddress(email: string){
        await this.page.fill(this.userEmail, email);
    }

    async selectgender(){
        await this.page.click(this.genderfemale);
    
    }

    async mobile(number: string){
        await this.page.fill(this.userNumber, number);
    }

    async setdob(date: string , month: string, year: string){
        await this.page.click(this.dob);
        await this.page.selectOption(this.monthselect, {label: month});
        await this.page.selectOption(this.yearselect, {label: year});
        await this.page.click(this.dateselect);
    }

    async fillsubject(subject: string){
        await this.page.fill(this.subject, subject);
        await this.page.keyboard.press('Enter');
    }

    async selecthobbies(){
        await this.page.click(this.hobbies);

    }

    async uploadpiture(filePath: string){
        await this.page.setInputFiles(this.uploadpic, filePath);

    }

    async fillAddress(address: string){
        await this.page.fill(this.address, address);
    }

    async submitform(){
        await this.page.click(this.submitbutton);
    }

    async verify(first: string, last: string){
        await expect(this.page.locator(this.modelcontent)).toContainText(this.firstName);
        await expect (this.page.locator(this.modelcontent)).toContainText(this.lastName);
    }


}