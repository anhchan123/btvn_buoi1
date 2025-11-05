import { test, expect } from '@playwright/test';

// Bài 1: Kiểm tra Title
test('has title', async ({ page }) => {
  await page.goto('https://material.playwrightvn.com/');
  
  // Kiểm tra rằng tiêu đề trang chứa text "Tài liệu học automation test"
  await expect(page).toHaveTitle(/Tài liệu học automation test/);
});

// Bài 2: Kiểm tra link "Bài học 1: Register Page"
test('get started link', async ({ page }) => {
  await page.goto('https://material.playwrightvn.com/');
  
  // Click vào link có text "Bài học 1: Register Page"
  await page.getByRole('link', { name: 'Bài học 1: Register Page' }).click();
  
  // Kiểm tra trang mới có heading với nội dung "User Registration"
  await expect(page.getByRole('heading', { name: 'User Registration' })).toBeVisible();
});
