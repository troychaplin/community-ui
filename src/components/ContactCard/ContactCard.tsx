import type { ComponentProps } from 'react';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface ContactCardProps extends ComponentProps<'section'> {
    /** The card's heading, e.g. "Primary contact" */
    eyebrow?: string;
    name: string;
    initials?: string;
    region?: Region;
    /** e.g. "Lead Organizer & Liaison" */
    role?: string;
    /** e.g. "@elena on Slack" */
    handle?: string;
    bio?: string;
    /** One or two ways to get in touch. The first is the main action. */
    actions?: { label: string; href: string }[];
    headingLevel?: keyof typeof headingLevelClasses;
}

// The group's main organizer, with a short bio and ways to reach them
export const ContactCard = ({
    eyebrow = 'Primary contact',
    name,
    initials,
    region,
    role,
    handle,
    bio,
    actions,
    headingLevel = 2,
    className,
    ...rest
}: ContactCardProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <section className={cx('wpc-contact-card', className)} {...rest}>
            <Heading className="wpc-contact-card__eyebrow">{eyebrow}</Heading>
            <div className="wpc-contact-card__person">
                <Avatar name={name} initials={initials} region={region} size="large" />
                <div className="wpc-contact-card__who">
                    <p className="wpc-contact-card__name">{name}</p>
                    {role && <p className="wpc-contact-card__role">{role}</p>}
                    {handle && <p className="wpc-contact-card__handle">{handle}</p>}
                </div>
            </div>
            {bio && <p className="wpc-contact-card__bio">{bio}</p>}
            {actions && actions.length > 0 && (
                <div className="wpc-contact-card__actions">
                    {actions.slice(0, 2).map((action, index) => (
                        <Button
                            key={action.href}
                            href={action.href}
                            variant={index === 0 ? 'strong' : 'outline'}
                            size="small"
                            fullWidth
                        >
                            {action.label}
                        </Button>
                    ))}
                </div>
            )}
        </section>
    );
};
