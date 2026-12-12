import { $ } from '@wdio/globals'
import BasePage from './base.js'    

class CaseDataPage extends BasePage {

    get accountDropdown () {
        return $('[data-testid="menu-account-popover-button"]');
    }

    get settingsLink () {
        return $('[data-testid="account-control-settings-button"');
    }

    async clickSettingsLink () {
        await this.settingsLink.click();
    }

    get switchToScale () {
        return $('span.fui-Text=MTECH QA - Scale')
    }

    get switchToGrowth () {
        return $('span.fui-Text=MTECH QA - Growth')
    }

    get termsOfServiceLink () {
        return $('[data-testid="menu-terms-of-service-link"]')
    }

    get privacyPolicyLink () {
        return $('[data-testid="menu-privacy-policy-link"]')
    }
    
    get dataAgreementLink () {
        return $('[data-testid="menu-data-processing-agreement-link"]')
    }
}

export default new CaseDataPage();