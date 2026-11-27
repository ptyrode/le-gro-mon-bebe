import DefaultLayout from '@/components/layouts/DefaultLayout';
import SettingsPage from '@/components/pages/SettingsPage/SettingsPage';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations();
    return {
        title: t('pages.settings.meta.title'),
        description: t('pages.settings.meta.description'),
    };
}

export default function SettingsPageDefault() {
    return (
        <DefaultLayout>
            <SettingsPage />
        </DefaultLayout>
    );
}
