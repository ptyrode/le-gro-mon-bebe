import Text from '@/components/ui/Text';
import { cn } from '@/utils/cn';
import type {
    InputHTMLAttributes,
    ReactNode,
    TextareaHTMLAttributes,
} from 'react';

interface FieldOwnProps {
    id: string;
    label: string;
    hint?: ReactNode;
    error?: string | null;
}

type FieldProps = FieldOwnProps &
    (
        | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
        | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
    );

const CONTROL_CLASSES =
    'border-peach text-chocolate focus:border-coral placeholder:text-taupe/60 aria-invalid:border-raspberry w-full rounded-xl border-2 bg-white px-4 py-3 outline-none';

export default function Field({
    id,
    label,
    hint,
    error,
    className,
    multiline,
    ...props
}: FieldProps) {
    const messageId = `${id}-message`;
    const message = error || hint;
    const controlProps = {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': message ? messageId : undefined,
    };

    return (
        <div className={className}>
            <Text
                as="label"
                htmlFor={id}
                variant="label"
                className="mb-2 block"
            >
                {label}
            </Text>
            {multiline ? (
                <textarea
                    {...controlProps}
                    className={cn(CONTROL_CLASSES, 'resize-none')}
                    {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
                />
            ) : (
                <input
                    {...controlProps}
                    className={CONTROL_CLASSES}
                    {...(props as InputHTMLAttributes<HTMLInputElement>)}
                />
            )}
            {message && (
                <Text
                    id={messageId}
                    variant={error ? 'error' : 'caption'}
                    className="mt-2"
                >
                    {message}
                </Text>
            )}
        </div>
    );
}
