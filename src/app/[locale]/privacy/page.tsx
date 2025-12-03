"use client"

import { useTranslations } from 'next-intl';

export default function PrivacyPolicy() {
    const t = useTranslations('legal');
    const tCommon = useTranslations('common');

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <div className="bg-background/50 backdrop-blur-sm border rounded-xl p-8 shadow-sm">
                <h1 className="text-3xl font-bold mb-6">{t('privacy_title')}</h1>
                <p className="text-sm text-muted-foreground mb-8">
                    {t('last_updated', { date: new Date().toLocaleDateString() })}
                </p>

                <div className="prose dark:prose-invert max-w-none space-y-6">
                    <p>{t('privacy_intro')}</p>

                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-800">
                        <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                            {t('local_storage_note')}
                        </p>
                    </div>

                    <h2>{tCommon('title')}</h2>
                    <p>
                        GeneradorQR.site uses Local Storage to save your QR code history and preferences directly on your device.
                        We do not track your personal browsing history or store your generated QR codes on our servers.
                    </p>

                    {/* Add more standard privacy policy sections here if needed */}
                </div>
            </div>
        </div>
    );
}
