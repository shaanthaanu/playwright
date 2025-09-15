import {Page} from '@playwright/test';

export async function takeScreenshotOnFailure({page}, testInfo){
    
    if(testInfo.status =='failed'){
        //take screentshot and attach to report 
        const screenshot = await page.screenshot();
        await testInfo.attach('screenshot-on-failure', {
            body: screenshot,
            contentType: 'image/png',
        });
    }
}
