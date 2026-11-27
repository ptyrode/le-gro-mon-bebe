import {
    isRateLimited,
    parseFeedback,
    sendFeedback,
} from '@/services/feedback';
import { getTranslations } from 'next-intl/server';

export async function POST(request: Request) {
    const body = await request.json().catch(() => null);
    if (body?.website) return new Response(null, { status: 204 });

    const parsed = parseFeedback(body);
    if ('error' in parsed) {
        return Response.json({ error: parsed.error }, { status: 400 });
    }
    if (await isRateLimited(request)) {
        return Response.json({ error: 'rateLimited' }, { status: 429 });
    }

    const t = await getTranslations();
    const { payload } = parsed;
    const sent = await sendFeedback(payload, {
        subject: t('messages.feedbackMail.subject'),
        text: [
            payload.message,
            payload.email
                ? t('messages.feedbackMail.replyTo', { email: payload.email })
                : t('messages.feedbackMail.noReply'),
        ].join('\n\n---\n'),
    });
    if (!sent) return Response.json({ error: 'failed' }, { status: 502 });
    return new Response(null, { status: 204 });
}
