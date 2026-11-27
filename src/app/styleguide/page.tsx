import DefaultLayout from '@/components/layouts/DefaultLayout';
import StyleguidePage from '@/components/pages/StyleguidePage/StyleguidePage';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations();
    return {
        title: t('pages.styleguide.meta.title'),
        description: t('pages.styleguide.meta.description'),
        robots: { index: false, follow: false },
    };
}

export default function StyleguidePageDefault() {
    return (
        <DefaultLayout
            hasBottomNav={false}
            requiresPregnancy={false}
        >
            <StyleguidePage />
        </DefaultLayout>
    );
}
