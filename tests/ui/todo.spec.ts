import { test, expect } from '@playwright/test';
import { TodoPage } from '../../pages/TodoPage';
import { todoSeed } from '../../fixtures/test-data';

test.describe('TodoMVC - core user flows', () => {
  let todo: TodoPage;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('adds a single todo', async () => {
    await todo.addTodo('Buy milk');
    await todo.expectVisibleCount(1);
    await expect(todo.todoTitles).toHaveText(['Buy milk']);
  });

  test('adds multiple todos from a data fixture', async () => {
    await todo.addTodos(todoSeed);
    await todo.expectVisibleCount(todoSeed.length);
    await expect(todo.todoTitles).toHaveText(todoSeed);
  });

  test('marks a todo as completed', async () => {
    await todo.addTodos(todoSeed);
    await todo.completeTodoByText(todoSeed[0]);
    await expect(todo.todoItems.first()).toHaveClass(/completed/);
  });

  test('filters active and completed todos', async ({ page }) => {
    await todo.addTodos(todoSeed);
    await todo.completeTodoByText(todoSeed[0]);

    await page.getByRole('link', { name: 'Active' }).click();
    await todo.expectVisibleCount(todoSeed.length - 1);

    await page.getByRole('link', { name: 'Completed' }).click();
    await todo.expectVisibleCount(1);
  });
});
