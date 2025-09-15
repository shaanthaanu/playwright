import {test, expect} from '@playwright/test';

test('post status', async({request})=>{
    const response = await request.post('https://reqres.in/api/users/2',{
        data: {
            name: 'shankari',
            job: 'qa'
        }

    })
    expect(response.status()).toBe(201);

})