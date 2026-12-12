import { $ } from '@wdio/globals'
import BasePage from './base.js'

class ExpectPage extends BasePage {

    get dashboardExpect () {
        return $('[data-testid="vert-nav-dashboard"]');
    }
    
    get accountDropdownOpen () {
        return $('span.fui-Subtitle1=Accounts');
    }

    get accountSettings () {
        return $('span.fui-Subtitle1=Account Settings')
    }

    get currentAccountGrowth () {
        return $('span.fui-Persona__primaryText=MTECH QA - Growth')
    }

    get termsOfServiceExpect () {
        return $('div=Terms of Service')
    }

    get privacyPolicyExpect () {
        return $('div=Privacy Policy')
    }

    get dataAgreementExpect () {
        return $('div=Data Processing Agreement')
    }
}

export default new ExpectPage();
