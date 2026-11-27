'use client';

import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Field from '@/components/ui/Field';
import Text from '@/components/ui/Text';
import {
    FEEDBACK_EMAIL_MAX_LENGTH,
    FEEDBACK_MESSAGE_MAX_LENGTH,
} from '@/constants/feedback';
import { ICONS } from '@/constants/icons';
import { ROUTE_API_FEEDBACK } from '@/constants/routes';
import { validateFeedback } from '@/utils/feedback';
import { track } from '@/utils/track';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';

type FeedbackStatus = 'idle' | 'sending' | 'sent';

export default function SettingsFeedbackSection() {
    const t = useTranslations();
    const [message, setMessage] = useState('');
    const [email, setEmail] = useState('');
    const [website, setWebsite] = useState('');
    const [status, setStatus] = useState<FeedbackStatus>('idle');
    const [error, setError] = useState<FeedbackError | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const invalid = validateFeedback(message, email);
        setError(invalid);
        if (invalid) return;

        setStatus('sending');
        const response = await fetch(ROUTE_API_FEEDBACK, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ message, email, website }),
        }).catch(() => null);

        const withEmail = email.trim() !== '';
        if (response?.ok) {
            track({
                event: 'feedback_submit',
                outcome: 'sent',
                with_email: withEmail,
            });
            setMessage('');
            setStatus('sent');
            return;
        }
        const body = await response?.json().catch(() => null);
        const outcome =
            body?.error === 'rateLimited' ? 'rateLimited' : 'failed';
        track({ event: 'feedback_submit', outcome, with_email: withEmail });
        setError(outcome);
        setStatus('idle');
    }

    function errorText(...keys: FeedbackError[]): string | null {
        if (!error || !keys.includes(error)) return null;
        return t(`forms.error.feedback.${error}`, {
            max: FEEDBACK_MESSAGE_MAX_LENGTH,
        });
    }

    return (
        <Card
            className="mb-5"
            title={t('pages.settings.feedback.title')}
            hint={t('pages.settings.feedback.body')}
        >
            {status === 'sent' ? (
                <div className="flex flex-col items-start gap-3">
                    <Text role="status">{t('messages.feedbackSent')}</Text>
                    <Button
                        variant="secondary"
                        size="sm"
                        icon={ICONS.idea}
                        onClick={() => setStatus('idle')}
                    >
                        {t('common.cta.suggestAnotherIdea')}
                    </Button>
                </div>
            ) : (
                <form
                    noValidate
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                >
                    <Field
                        multiline
                        id="feedback-message"
                        rows={4}
                        maxLength={FEEDBACK_MESSAGE_MAX_LENGTH}
                        label={t('forms.fields.feedbackMessage.label')}
                        placeholder={t(
                            'forms.fields.feedbackMessage.placeholder'
                        )}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        error={errorText('missing', 'tooLong')}
                    />
                    <Field
                        id="feedback-email"
                        type="email"
                        autoComplete="email"
                        maxLength={FEEDBACK_EMAIL_MAX_LENGTH}
                        label={t('forms.fields.feedbackEmail.label')}
                        hint={t('forms.fields.feedbackEmail.hint')}
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        error={errorText('invalidEmail')}
                    />
                    <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="sr-only"
                        value={website}
                        onChange={(event) => setWebsite(event.target.value)}
                    />
                    <div className="flex flex-col items-start gap-2">
                        <Button
                            type="submit"
                            icon={ICONS.idea}
                            disabled={status === 'sending'}
                        >
                            {t('common.cta.suggestIdea')}
                        </Button>
                        {errorText('rateLimited', 'failed') && (
                            <Text
                                variant="error"
                                role="alert"
                            >
                                {errorText('rateLimited', 'failed')}
                            </Text>
                        )}
                    </div>
                </form>
            )}
        </Card>
    );
}
