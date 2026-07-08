import { test, expect, Locator } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:4200/")
})

test.describe('Form layouts page', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test('input fields', async ({ page }) => {
        const emailField = page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: 'Email' })
        await emailField.fill('aro@sv.com')
        await emailField.clear()
        await emailField.pressSequentially('basmin@sv.com', { delay: 100 })

        // generic assertion
        let emailValue = await emailField.textContent()
        console.log('text content: ', emailValue)
        expect.soft(emailValue).toEqual('basmin@sv.com')

        // locator assertion
        emailValue = await emailField.inputValue()
        console.log('input value: ', emailValue)
        await expect(emailField).toHaveValue('basmin@sv.com')
    })
})

test.describe('Modal and Overlays page', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByTitle('Modal & Overlays').click()
        await page.getByText('Toastr').click()
    })

    test('checkboxes', async ({ page }) => {
        const hideOnClickCheckbox = page.getByLabel('Hide on click')
        await hideOnClickCheckbox.uncheck({ force: true })
        await expect(hideOnClickCheckbox).not.toBeChecked()
    })
})

test.describe('Lists and dropdowns', () => {

    test('lists', async ({ page }) => {
        const themeDropdown = page.locator('ngx-header nb-select')
        await themeDropdown.click()

        const optionList = page.getByRole('list').locator('nb-option')
        await expect(optionList).toHaveText(["Light", "Dark", "Cosmic", "Corporate"])

        const pageHeader = page.locator('nb-layout-header')

        const colours = {
            "Light": "rgb(255, 255, 255)",
            "Dark": "rgb(34, 43, 69)",
            "Cosmic": "rgb(50, 50, 89)",
            "Corporate": "rgb(255, 255, 255)"
        }

        const options = await optionList.all()

        for (let colour in colours) {
            await optionList.filter({ hasText: colour }).click()
            await expect(pageHeader).toHaveCSS('background-color', colours[colour])
            if (colour != "Corporate") await themeDropdown.click()
        }
    })
})

test('Tooltips', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()
    await page.locator('nb-card', { hasText: 'Tooltip Placements' }).getByRole('button', { name: 'TOP' }).hover()
    expect(await page.locator('nb-tooltip').textContent()).toEqual('This is a tooltip')
})

test.describe('Web tables', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()
    })

    test('dialog box', async ({ page }) => {
        const smartTable = page.getByRole('table')
        page.on('dialog', async (dialog) => {
            expect(dialog.message()).toEqual('Are you sure you want to delete?')
            await dialog.accept()
        })
        await smartTable.locator('tbody tr', { hasText: 'mdo@gmail.com' }).locator('i.nb-trash').click()
        await expect(smartTable.locator('tbody tr').first()).not.toHaveText('mdo@gmail.com')
    })

    test('Update a table content', async ({ page }) => {
        const targetRow = page.getByRole('row', { name: 'twitter@outlook.com' })
        await targetRow.locator('i.nb-edit').click()
        const ageInput = page.locator("input-editor").getByPlaceholder("Age")
        await ageInput.fill('25', { timeout: 5000 })
        await page.locator('i.nb-checkmark').click()
        await expect(targetRow).toContainText('25')
    })

    test('Update age based on the id column', async ({ page }) => {

        const TARGET_USER_ID = 60
        const NEW_AGE = 99

        const nextPageIcon = page.locator('li.page-item:has(a[aria-label="Next"])')
        // .getByRole('link', { name: 'Next' })

        while (true) {
            let rows = await page.locator('tbody tr').all()
            const isUpdated = await updateAgefor(TARGET_USER_ID, NEW_AGE, rows)

            if (isUpdated) break

            const nextDisabled = await nextPageIcon.evaluate(el => el.classList.contains('disabled'))
            console.log('enabled: ', nextDisabled)
            // await page.pause()
            if (!nextDisabled) {
                await nextPageIcon.click()
            } else {
                break
            }

        }

        async function updateAgefor(userIDToUpdate: number, age: number, rows: Locator[]) {

            for (const row of rows) {
                const id = row.locator('td').nth(1)
                const userID: string = await id.textContent() ?? ''

                if (userID === userIDToUpdate.toString()) {
                    await row.locator('.nb-edit').click()
                    await page.locator("input-editor").getByPlaceholder("Age").fill(age.toString())
                    await page.locator('i.nb-checkmark').click()
                    await expect(row).toContainText(age.toString())
                    return true
                }
            }
            return false
        }
    })

    test('Search for users with specific age', async ({ page }) => {

        const searchByAgeInput = page.getByPlaceholder('Age')
        const nextPageIcon = page.locator('li.page-item:has(a[aria-label="Next"])')

        const ages = ["20", "30", "40", "200"]

        for (const age of ages) {
            await searchByAgeInput.fill(age)
            await page.waitForTimeout(500)

            while (true) {
                const rows = await page.locator('tbody tr').all()

                for (const row of rows) {
                    const rowAge = (await row.locator('td').last().textContent() ?? '').trim()
                    
                    if(age === "200") {
                        expect(row).toContainText('No data found')

                    } else {
                        expect(rowAge).toEqual(age)
                    }                    
                }
                const isVisible = await nextPageIcon.isVisible()
                if (!isVisible) break

                const isDisabled = await nextPageIcon.evaluate(el => el.classList.contains('disabled'))
                if (isDisabled) break

                await nextPageIcon.click()
            }
        }
    })
})

test.describe('Date pickers', () => {
    test.beforeEach(async({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Datepicker').click()
    })

    test('Common datepicker', async({page}) => {
        const formPicker = page.getByPlaceholder('Form Picker')
        await formPicker.click()        

        const date = new Date()
        date.setDate(date.getDate() + 277)
        const expectedDate = date.getDate().toString()
        const expectedMonthShort = date.toLocaleString('En-US', { month: 'short' })
        const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
        const expectedYear = date.getFullYear().toString()
        const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear} `
        let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
 
        while(!currentMonthAndYear.includes(expectedMonthAndYear)) {
            await page.locator('nb-calendar-pageable-navigation g[data-name="chevron-right"]').click()
            currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        }

        await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, {exact: true}).click()
        await expect(formPicker).toHaveValue(`${expectedMonthShort} ${expectedDate}, ${expectedYear}`)
        // await page.pause()
    })
})

