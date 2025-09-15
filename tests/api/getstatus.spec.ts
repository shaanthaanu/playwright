import {test, expect} from '@playwright/test';

test('getstatius', async({request})=>{
    const response = await request.get('https://reqres.in/api/users/2');

    expect(response.status()).toBe(200);

    const body = await response.json();
    console.log(body);

    expect(body.data.id).toBe(2);
    expect(body.data.email).toBe("@reqres.in");
});