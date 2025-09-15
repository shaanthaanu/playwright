import {test,expect} from '@playwright/test';

test('getrequest', async({request})=>{
    const response = await request.get('https://reqres.in/api/users?page=2');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toEqual(expect.objectContaining({
        page: expect.any(Number),
        per_page:expect.any(Number),
        total:expect.any(Number),
        total_pages:expect.any(Number),
        data:expect.any(Array)

    }))

    expect(body.data[0]).toEqual({
        id: expect.any(Number),
     email: expect.any(String),
     first_name: expect.any(String),
     last_name: expect.any(String),
     avatar: expect.any(String),
    })
    expect(body.page).toBe(2);

})