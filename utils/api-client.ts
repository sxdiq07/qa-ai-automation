import { type APIRequestContext, type APIResponse } from '@playwright/test';

const API_BASE = 'https://jsonplaceholder.typicode.com';

/**
 * Small client that wraps the Playwright `request` fixture so API specs
 * read at the level of intent ("get user") rather than raw HTTP plumbing.
 */
export class JsonPlaceholderClient {
  constructor(private readonly request: APIRequestContext) {}

  getUsers(): Promise<APIResponse> {
    return this.request.get(`${API_BASE}/users`);
  }

  getUser(id: number): Promise<APIResponse> {
    return this.request.get(`${API_BASE}/users/${id}`);
  }

  createPost(data: { title: string; body: string; userId: number }): Promise<APIResponse> {
    return this.request.post(`${API_BASE}/posts`, { data });
  }
}
