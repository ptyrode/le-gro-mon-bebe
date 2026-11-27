import {
    FEEDBACK_EMAIL,
    FEEDBACK_RATE_LIMIT,
    FEEDBACK_RATE_WINDOW_S,
    FEEDBACK_RESEND_URL,
    FEEDBACK_SENDER,
} from '@/constants/feedback';
import { getRedisClient } from '@/services/redis';
import { validateFeedback } from '@/utils/feedback';
import { createHash } from 'node:crypto';

function parseFeedback(
    value: unknown
): { payload: FeedbackPayload } | { error: FeedbackError } {
    const { message, email } = (value ?? {}) as Record<string, unknown>;
    const text = typeof message === 'string' ? message : '';
    const address = typeof email === 'string' ? email : '';
    const error = validateFeedback(text, address);
    if (error) return { error };
    return {
        payload: { message: text.trim(), email: address.trim() || null },
    };
}

function getClientKey(request: Request): string {
    const ip =
        request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
        'unknown';
    return createHash('sha256').update(ip).digest('hex').slice(0, 32);
}

async function isRateLimited(request: Request): Promise<boolean> {
    if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
        return false;
    }
    const key = `feedback:rate:${getClientKey(request)}`;
    try {
        const count = await getRedisClient().incr(key);
        if (count === 1) {
            await getRedisClient().expire(key, FEEDBACK_RATE_WINDOW_S);
        }
        return count > FEEDBACK_RATE_LIMIT;
    } catch (error) {
        console.warn('feedback rate limit', error);
        return false;
    }
}

async function sendFeedback(
    payload: FeedbackPayload,
    mail: FeedbackMail
): Promise<boolean> {
    const response = await fetch(FEEDBACK_RESEND_URL, {
        method: 'POST',
        headers: {
            authorization: `Bearer ${process.env.RESEND_API_KEY ?? ''}`,
            'content-type': 'application/json',
        },
        body: JSON.stringify({
            from: FEEDBACK_SENDER,
            to: [FEEDBACK_EMAIL],
            subject: mail.subject,
            text: mail.text,
            ...(payload.email ? { reply_to: payload.email } : {}),
        }),
    });
    if (!response.ok) {
        console.warn('feedback resend', response.status, await response.text());
    }
    return response.ok;
}

export { isRateLimited, parseFeedback, sendFeedback };
