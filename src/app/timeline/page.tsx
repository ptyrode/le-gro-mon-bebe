import DefaultLayout from '@/components/layouts/DefaultLayout';
import TimelinePage from '@/components/pages/TimelinePage/TimelinePage';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations();
    return {
        title: t('pages.timeline.meta.title'),
        description: t('pages.timeline.meta.description'),
    };
}

export default function TimelinePageDefault() {
    return (
        <DefaultLayout>
            <TimelinePage />
        </DefaultLayout>
    );
}
