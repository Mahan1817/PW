import { test, expect } from '@playwright/test';

test('TC10 Get Posts', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.length).toBeGreaterThan(0);
});

test('TC11 Get Single Post', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(1);
});

test('TC12 Create Post', async ({ request }) => {

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        title: 'Playwright',
        body: 'Automation Testing',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);
});

test('TC13 Invalid Endpoint', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/99999'
  );

  expect(response.status()).toBe(404);
});