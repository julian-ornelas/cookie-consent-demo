import * as CookieConsent from 'https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.3.1/dist/cookieconsent.esm.js';

// --- Google Consent Mode v2 ---
// `gtag` and `dataLayer` are defined in index.html <head>; here we only
// UPDATE consent in response to CookieConsent events.

function updateGtagConsent() {
    gtag('consent', 'update', {
        analytics_storage: CookieConsent.acceptedCategory('analytics') ? 'granted' : 'denied',
        ad_storage: CookieConsent.acceptedCategory('marketing') ? 'granted' : 'denied',
        ad_user_data: CookieConsent.acceptedCategory('marketing') ? 'granted' : 'denied',
        ad_personalization: CookieConsent.acceptedCategory('marketing') ? 'granted' : 'denied'
    });
}

CookieConsent.run({
    cookie: {
        name: 'cookie_consent_preferences',
        domain: 'cookie.julianornelas.com',
        path: '/',
        sameSite: 'Lax'
    },
    categories: {
        necessary: {
            enabled: true,
            readOnly: true
        },
        analytics: {
            enabled: false
        },
        marketing: {
            enabled: false
        }
    },

    language: {
        default: 'en',
        translations: {
            en: {
                consentModal: {
                    title: 'We use cookies',
                    description: 'We use cookies to make the site work and, with your consent, to understand how you use it.',
                    acceptAllBtn: 'Accept all',
                    acceptNecessaryBtn: 'Reject all',
                    showPreferencesBtn: 'Manage preferences'
                },
                preferencesModal: {
                    title: 'Cookie preferences',
                    acceptAllBtn: 'Accept all',
                    acceptNecessaryBtn: 'Reject all',
                    savePreferencesBtn: 'Save preferences',
                    closeIconLabel: 'Close',
                    sections: [
                        {
                            title: 'Strictly necessary cookies',
                            description: 'These cookies are essential for the website to work and cannot be disabled.',
                            linkedCategory: 'necessary'
                        },
                        {
                            title: 'Performance and analytics',
                            description: 'These cookies collect information about how you use our website.',
                            linkedCategory: 'analytics'
                        },
                        {
                            title: 'Marketing',
                            description: 'These cookies track users and display relevant advertisements.',
                            linkedCategory: 'marketing'
                        },
                        {
                            title: 'More information',
                            description: 'For any questions about our cookie policy, please <a href="#contact-page">contact us</a>.'
                        }
                    ]
                }
            }
        }
    },

    onFirstConsent: () => updateGtagConsent(),
    onConsent: () => updateGtagConsent(),
    onChange: () => updateGtagConsent()
});