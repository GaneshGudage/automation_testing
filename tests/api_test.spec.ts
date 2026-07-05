import { test, expect } from '@playwright/test';

test('API Test', async ({ request }) => {
  const response = await request.get('https://automationexercise.com/api/productsList');
  await expect(response.status()).toBe(200);

  const text = await response.text();
  expect(text).toContain('Blue Top');
//   console.log(await response.json());

});

test('API Test post', async ({ request }) => {
  const response = await request.post('https://automationexercise.com/api/searchProduct',{
    data: {
      "id": 44,
      "name": "Summer White Top",
      "price": "Rs. 400",
      "brand": "H&M",
      "category": {
        "usertype": {
          "usertype": "Women"
        },
        "category": "Tops"
      }
        }
  });
  await expect(response.status()).toBe(200);

});

test('API put Test', async ({ request }) => {
  const response = await request.put('https://automationexercise.com/api/updateAccount',{
    data:{
    name: 'John Doe',
    email: 'john.doe@example.com',
    password: 'password123',
    title: 'Mr',
    birth_date: '15',
    birth_month: '06',
    birth_year: '1990',
    firstname: 'John',
    lastname: 'Doe',
    company: 'ABC Inc',
    address1: '123 Main St',
    address2: 'Apt 4B',
    country: 'USA',
    zipcode: '12345',
    state: 'NY',
    city: 'New York',
    mobile_number: '+1234567890'
    }
  });
  await expect(response.status()).toBe(200);
  console.log(await response.json());
});

test('API Post again Test', async ({ request }) => {
  const response = await request.get('https://automationexercise.com/api/verifyLogin',{
    data: {
      "email": "john.doe@example.com",
      "password": "password123"
    }
  });
  await expect(response.status()).toBe(200);

  const text = await response.text();
//   expect(text).toContain('Blue Top');
  console.log(await response.json());

});

test('API_get_Test', async ({ request }) => {
  const response = await request.get('https://api.restful-api.dev/collections');
  await expect(response.status()).toBe(403)

  const text = await response.text();
});