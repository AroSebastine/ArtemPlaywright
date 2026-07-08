import { test, expect } from '@playwright/test'

import * as date from '../utils/date'

test.describe('datepicker tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:4200')
        await page.getByText('Forms').click()
        await page.getByText('Datepicker').click()
        await expect(page).toHaveURL(/datepicker/)
    })

    test('Commonx datepickerx', async ({ page }) => {
        const commonDatepickerForm = page.locator('nb-card', { hasText: 'Common Datepicker' })
        const commonDatepicker = await commonDatepickerForm.locator('input')
        await commonDatepicker.click()

        const calendar = page.locator('nb-calendar.ng-star-inserted')
        const calendarHeader = calendar.locator('nb-card-header')
        const calendarMonthAndYear = calendarHeader.locator('button:not([class*="month"])')

        const fullDate = date.getTodaysDatePlus(1000).split(' ')
        const day = fullDate[1].replace(',', '')
        const month = fullDate[0]
        const year = fullDate[2]

        async function getCalendarMonthAndYear() {
            return (await calendarMonthAndYear.textContent()).trim().split(' ')            
        }

        while (true) {
            const [calMonth, calYear] = await getCalendarMonthAndYear()
            if(calMonth.includes(month) && calYear.includes(year)) break
            await calendarHeader.locator(`button:has(g[data-name='chevron-right'])`).click()
        }

        await page.locator('nb-calendar-day-cell:not(.bounding-month) div').getByText(`${day}`, { exact: true }).click()
        await expect(commonDatepicker).toHaveValue(`${month} ${day}, ${year}`)

        
    })
})