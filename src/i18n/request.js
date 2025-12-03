/* eslint-disable @typescript-eslint/no-require-imports */
const { getRequestConfig } = require('next-intl/server');

module.exports = getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;
    if (!locale || !['en', 'es'].includes(locale)) {
        locale = 'es';
    }

    return {
        locale,
        messages: (await import(`../../messages/${locale}.json`)).default
    };
});
