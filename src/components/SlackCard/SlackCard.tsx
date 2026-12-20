import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../Button';
import { cx, initialsFrom } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface ChatMessage {
    author: string;
    initials?: string;
    region?: Region;
    /** As it should read, e.g. "10:42" */
    time: string;
    text: ReactNode;
}

export interface SlackCardProps extends Omit<ComponentProps<'article'>, 'title'> {
    eyebrow?: string;
    title: string;
    description?: string;
    /** The channel the preview shows, e.g. "# yow-ottawa" */
    channel: string;
    messages: ChatMessage[];
    cta: { label: string; href: string };
    previewLabel?: string;
    headingLevel?: keyof typeof headingLevelClasses;
}

// An invitation to the community Slack with a preview of a channel
export const SlackCard = ({
    eyebrow,
    title,
    description,
    channel,
    messages,
    cta,
    previewLabel = 'Recent messages',
    headingLevel = 2,
    className,
    ...rest
}: SlackCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <article className={cx('wpc-slack-card', className)} {...rest}>
            <div className="wpc-slack-card__text">
                {eyebrow && <p className="wpc-slack-card__eyebrow">{eyebrow}</p>}
                <Heading className="wpc-slack-card__title">{title}</Heading>
                {description && <p className="wpc-slack-card__description">{description}</p>}
            </div>
            <figure className="wpc-slack-card__preview">
                <figcaption className="wpc-slack-card__channel">
                    <span className="sr-only">{previewLabel}: </span>
                    {channel}
                </figcaption>
                <ul role="list" className="wpc-slack-card__messages">
                    {messages.map((message, index) => (
                        <li
                            key={index}
                            className={`wpc-slack-card__message wpc-slack-card__message--region-${message.region ?? 'ontario'}`}
                        >
                            <span className="wpc-slack-card__avatar" aria-hidden="true">
                                {message.initials ?? initialsFrom(message.author)}
                            </span>
                            <div>
                                <p className="wpc-slack-card__author">
                                    {message.author} <span className="wpc-slack-card__time">{message.time}</span>
                                </p>
                                <p className="wpc-slack-card__body">{message.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </figure>
            <Button href={cta.href} variant="strong" className="wpc-slack-card__cta">
                {cta.label}
            </Button>
        </article>
    );
};
