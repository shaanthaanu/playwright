import { test, expect } from '@playwright/test';

test('reqres login only', async ({ request }) => {
  const loginres = await request.post('https://reqres.in/api/login', {
    headers: { 'Content-Type': 'application/json' },
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    }
  });

  console.log('Status:', loginres.status());
  console.log('Response:', await loginres.text());
});