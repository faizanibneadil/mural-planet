import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('home page shows the hero and links to the artist page', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveTitle('Mural Planet')
    await expect(page.locator('h1')).toContainText('people')
    await page.locator('main').getByRole('link', { name: 'Register as an artist' }).click()
    await expect(page.locator('h1')).toHaveText("Paint Karachi's walls with us.")
  })

  test('work filter shows one sector, and stays on when pressed again', async ({ page }) => {
    await page.goto('http://localhost:3000/work')
    const cards = page.locator('main section').nth(1).getByRole('img')
    await expect(cards).toHaveCount(9)
    const schools = page.getByRole('button', { name: 'Schools' })
    await schools.click()
    await expect(cards).toHaveCount(2)
    await schools.click()
    await expect(cards).toHaveCount(2)
  })

  test('unknown pages show the 404 page', async ({ page }) => {
    const response = await page.goto('http://localhost:3000/blog')
    expect(response?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('This wall is still blank.')
  })
})
