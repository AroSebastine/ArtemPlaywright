import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('locators', async ({ page }) => {


    // await page.locator('input').first().click()

    // await page.locator('#inputEmail1').click()

    // console.log(await page.locator('.shape-rectangle').count())

    // page.locator('[id="inputEmail1"]')

    // await page.locator('input[id="inputEmail1"][class="input-full-width size-medium status-basic shape-rectangle nb-transition"]').click()

    // console.log('Inner text:', await page.locator(':text-is("Using the Grid")').innerText())

    page.locator(':text-is("Using the Grid")')

    await page.locator('//*[@id="inputEmail1"]').fill('Aro')
})

test('user facing locators', async ({ page }) => {
    // await page.getByRole('textbox', { name: 'Password' }).first().fill('123!')

    // await page.getByPlaceholder('Jane Doe').fill('Aro Hendric')
    // await page.getByLabel('Email').first().fill('aro@stratavote.com')
    // await page.getByText('Using the Grid').click()

    // await page.getByTitle('IoT Dashboard').click()

    await page.getByTestId('SignIn').click()




})

