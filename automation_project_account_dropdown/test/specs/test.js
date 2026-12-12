import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import ExpectPage from '../pageobjects/expect.js'
import AccountDropdownPage from '../pageobjects/accountdropdown.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.open()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await browser.pause(5000)

        if (await ExpectPage.dashboardExpect.isExisting() === false) {
            await browser.refresh()
        }

        await expect(ExpectPage.dashboardExpect).toBeExisting()
        await expect(ExpectPage.dashboardExpect).toHaveText(
            expect.stringContaining('Dashboard'))
    })

    it('should open and close account dropdown', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await browser.pause(3000)
        await expect(ExpectPage.accountDropdownOpen).toBeExisting()
        await expect(ExpectPage.accountDropdownOpen).toHaveText(
            expect.stringContaining('Accounts'))
        await browser.pause(3000)
        await AccountDropdownPage.accountDropdown.click()
        await expect(ExpectPage.accountDropdownOpen).not.toBeExisting()
        await browser.pause(3000)
        await AccountDropdownPage.accountDropdown.click()
        await browser.pause(3000)
        await expect(ExpectPage.accountDropdownOpen).toBeExisting()
        await expect(ExpectPage.accountDropdownOpen).toHaveText(
            expect.stringContaining('Accounts'))
        await browser.pause(3000)
        await (ExpectPage.dashboardExpect).click()
        await expect(ExpectPage.accountDropdownOpen).not.toBeExisting()
        await browser.pause(3000)
    })

    it('should open account dropdown and click on settings', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await browser.pause(3000)
        await expect(ExpectPage.accountDropdownOpen).toBeExisting()
        await expect(ExpectPage.accountDropdownOpen).toHaveText(
            expect.stringContaining('Accounts'))
        await browser.pause(3000)
        await AccountDropdownPage.clickSettingsLink()
        await expect(ExpectPage.accountSettings).toBeExisting()
        await browser.pause(3000)
    })

    it('should switch from MTECH QA - Scale to MTECH QA - Growth', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.switchToScale.click()
        await browser.pause(5000)
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.switchToGrowth.click()
        await expect(ExpectPage.currentAccountGrowth).toBeExisting()
        await browser.pause(5000)
    })

    it('should verify that Terms of Service, Privacy Policy, and Data Agreement links work', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await browser.pause(3000)
        await AccountDropdownPage.termsOfServiceLink.click()
        await expect(ExpectPage.termsOfServiceExpect).toBeExisting()
        await browser.pause(3000)
        await browser.keys('Escape')
        await AccountDropdownPage.accountDropdown.click()
        await browser.pause(3000)
        await AccountDropdownPage.privacyPolicyLink.click()
        await expect(ExpectPage.privacyPolicyExpect).toBeExisting()
        await browser.pause(3000)
        await browser.keys('Escape')
        await AccountDropdownPage.accountDropdown.click()
        await browser.pause(3000)
        await AccountDropdownPage.dataAgreementLink.click()
        await expect(ExpectPage.dataAgreementExpect).toBeExisting()
        await browser.pause(3000)
        await browser.keys('Escape')
    })
})