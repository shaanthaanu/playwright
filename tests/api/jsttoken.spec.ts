import {test,expect,request} from '@playwright/test';
import jwt from 'jsonwebtoken';
import fs from 'fs';

test('jsontoken', async()=>{
    //read private key 
    const privatekey= fs.readFileSync('api-check-app.2025-09-06.private-key.pem', 'utf8');

    //create jwt 

    const appId  = "1907262";
    const jwtToken = jwt.sign({
        iat: Math.floor(Date.now()/1000) - 60,
        exp: Math.floor(Date.now()/1000)+ (10*60),
        iss: appId
    },
    privatekey,
    {algorithm: 'RS256'}
     );

     const requestcontext = await request.newContext();
     const response = await requestcontext.post(
        'https://api.github.com/app/installations/84577269/access_tokens', 
        {
            headers: {
                Authorization: `Bearer ${jwtToken}`, 
                Accept:'application/vnd.github+json',

            },

        }
     );
     const responseBody =  await response.json();
     console.log(responseBody);

     const token = responseBody.token;

     const repoResponse = await requestcontext.get(
        'https://api.github.com/user/repos',
        {
            headers: {
                Authorization: `token ${token}`,
                Accept: 'application/vnd.github+json',
            },
        }
     );

     console.log(await repoResponse.json());

})