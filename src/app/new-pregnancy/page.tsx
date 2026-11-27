import DefaultLayout from '@/components/layouts/DefaultLayout';
import NewPregnancyPage from '@/components/pages/NewPregnancyPage/NewPregnancyPage';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations();
    return {
        title: t('pages.newPregnancy.meta.title'),
        description: t('pages.newPregnancy.meta.description'),
    };
}

export default function NewPregnancyPageDefault() {
    return (
        <DefaultLayout hasBottomNav={false}>
            <NewPregnancyPage />
        </DefaultLayout>
    );
}
