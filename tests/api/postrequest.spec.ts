import{test,expect} from '@playwright/test';

test('postrequest', async({request})=>{
    const response = await request.post('https://reqres.in/api/login',{
        data: {
            email: 'eve.holt@reqres.in',
            password: 'cityslicka'
        }
    });
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const token = responseBody.token; //capture token

    const userResponse = await request.get('https://reqres.in/api/users/2', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    expect(userResponse.status()).toBe(200);
    const user = await userResponse.json();
    expect(user.data.email).toBe('janet.weaver@reqres.in')
})