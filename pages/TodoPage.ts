import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the TodoMVC demo app at https://demo.playwright.dev/todomvc
 * Encapsulates locators and user actions so specs stay readable and resilient.
 */
export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoTitles: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.todoTitles = page.getByTestId('todo-title');
  }

  async goto(): Promise<void> {
    await this.page.goto('/todomvc');
  }

  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(items: string[]): Promise<void> {
    for (const item of items) {
      await this.addTodo(item);
    }
  }

  async completeTodoByText(text: string): Promise<void> {
    const item = this.todoItems.filter({ hasText: text });
    await item.getByRole('checkbox').check();
  }

  async expectVisibleCount(count: number): Promise<void> {
    await expect(this.todoItems).toHaveCount(count);
  }
}
