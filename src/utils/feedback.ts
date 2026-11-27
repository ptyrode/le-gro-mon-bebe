import {
    FEEDBACK_EMAIL_MAX_LENGTH,
    FEEDBACK_MESSAGE_MAX_LENGTH,
} from '@/constants/feedback';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFeedback(
    message: string,
    email: string
): FeedbackError | null {
    if (!message.trim()) return 'missing';
    if (message.length > FEEDBACK_MESSAGE_MAX_LENGTH) return 'tooLong';
    if (
        email.trim() &&
        (email.length > FEEDBACK_EMAIL_MAX_LENGTH ||
            !EMAIL_PATTERN.test(email.trim()))
    ) {
        return 'invalidEmail';
    }
    return null;
}

export { validateFeedback };
