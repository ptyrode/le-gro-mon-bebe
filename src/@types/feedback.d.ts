type FeedbackError =
    'missing' | 'tooLong' | 'invalidEmail' | 'rateLimited' | 'failed';

interface FeedbackPayload {
    message: string;
    email: string | null;
}

interface FeedbackMail {
    subject: string;
    text: string;
}
