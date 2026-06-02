import { test, expect } from '@playwright/test';
import { z } from 'zod';
import { JsonPlaceholderClient } from '../../utils/api-client';

// Contract / schema the API is expected to honor.
const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.string().email(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    zipcode: z.string(),
  }),
});

test.describe('JSONPlaceholder API - users', () => {
  test('GET /users returns 200 and every record matches the schema', async ({ request }) => {
    const client = new JsonPlaceholderClient(request);
    const res = await client.getUsers();

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    // Schema verification on every record, not just the first.
    for (const user of body) {
      expect(() => userSchema.parse(user)).not.toThrow();
    }
  });

  test('GET /users/:id returns the requested user', async ({ request }) => {
    const client = new JsonPlaceholderClient(request);
    const res = await client.getUser(1);

    expect(res.status()).toBe(200);
    const user = userSchema.parse(await res.json());
    expect(user.id).toBe(1);
  });

  test('GET /users/:id with a non-existent id returns 404', async ({ request }) => {
    const client = new JsonPlaceholderClient(request);
    const res = await client.getUser(99999);
    expect(res.status()).toBe(404);
  });

  test('POST /posts creates a resource and echoes the payload', async ({ request }) => {
    const client = new JsonPlaceholderClient(request);
    const payload = { title: 'qa-demo', body: 'created by automated test', userId: 1 };
    const res = await client.createPost(payload);

    expect(res.status()).toBe(201);
    const created = await res.json();
    expect(created).toMatchObject(payload);
    expect(created.id).toBeTruthy();
  });
});
