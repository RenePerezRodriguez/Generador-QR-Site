import { getRequestConfig } from 'next-intl/server';
import fs from 'fs';
import path from 'path';

export default getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;
    if (!locale || !['en', 'es'].includes(locale)) {
        locale = 'es';
    }

    const messagesPath = path.join(process.cwd(), 'src', 'messages', `${locale}.json`);
    let messages;
    try {
        messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    } catch (error) {
        console.error(`Error loading messages for locale ${locale}:`, error);
        messages = {};
    }

    return {
        locale,
        messages
    };
});
