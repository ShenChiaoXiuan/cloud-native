import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:5173'

test('新增 Todo 後，畫面上應該出現該 Todo', async ({ page }) => {
  // Mock 初始空列表
  await page.route('**/api/v1/todos', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ todos: [] }),
      })
    }
  })

  await page.goto(BASE_URL)

  // Mock POST 新增 + 之後的 GET
  const newTodo = {
    id: 'mock-id-1',
    name: 'Test Todo',
    description: 'Test Description',
    status: false,
  }

  await page.route('**/api/v1/todos', async (route) => {
    const method = route.request().method()
    if (method === 'POST') {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ todo: newTodo }),
      })
    } else if (method === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ todos: [newTodo] }),
      })
    }
  })

  // 填入資料並送出
  await page.getByPlaceholder('Name').fill('Test Todo')
  await page.getByPlaceholder('Description').fill('Test Description')
  await page.getByRole('button', { name: 'Add Todo' }).click()

  // 確認畫面上出現 Test Todo
  await expect(page.getByRole('heading', { name: 'Test Todo' })).toBeVisible()
  await expect(page.getByText('Test Description')).toBeVisible()
})

test('刪除 Todo 後，畫面上應該消失', async ({ page }) => {
  // Mock 初始有一筆資料
  const existingTodo = {
    id: 'mock-id-2',
    name: 'Todo To Delete',
    description: 'Will Be Deleted',
    status: false,
  }

  await page.route('**/api/v1/todos', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ todos: [existingTodo] }),
      })
    }
  })

  await page.goto(BASE_URL)

  // 確認 Todo 出現在畫面上
  await expect(page.getByRole('heading', { name: 'Todo To Delete' })).toBeVisible()

  // Mock DELETE 請求
  await page.route('**/api/v1/todos/**', async (route) => {
    if (route.request().method() === 'DELETE') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'deleted' }),
      })
    }
  })

  // 按下 Delete 按鈕
  await page.getByRole('button', { name: 'Delete' }).click()

  // Mock 刪除後 GET 回空列表
  await page.route('**/api/v1/todos', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ todos: [] }),
      })
    }
  })

  // 確認畫面上消失了
  await expect(page.getByRole('heading', { name: 'Todo To Delete' })).not.toBeVisible()
})
