import {test, expect} from '@playwright/test';
import path from 'path';

test('newtask', async({page})=>{

    await page.goto('https://demo.playwright.dev/todomvc');

    const todos = ['Buy groceries', 'Pay bills', 'Read a book'];
    for (const todo of todos){
        await page.getByPlaceholder('What needs to be done?').fill(todo);
        await page.keyboard.press('Enter');
    }
    for (const todo of todos){
        await expect(page.getByText(todo)).toBeVisible();
    }
    const bills = await page.locator('li', {has: page.getByText('Pay bills')});
    await bills.getByRole('checkbox', {name:'Toggle Todo'}).check();
    await expect(bills.getByRole('checkbox', {name:'Toggle Todo'})).toBeChecked(); 


    await page.getByRole('link', {name: 'Active'}).click();
    await expect(page.getByTestId('todo-count').filter({hasText:'2'})).toBeVisible();

    await page.getByRole('link', {name: 'Completed'}).click();
    await expect(bills.getByRole('checkbox', {name:'Toggle Todo'})).toBeChecked();

    await page.getByRole('button', {name: 'Clear completed'});

    await page.getByRole('link', {name: 'All'}).click();

    await expect(page.getByTestId('todo-count').filter({hasText:'2'})).toBeVisible();

    await page.screenshot({path:'screenshot/final-state.png', fullPage: true});
})