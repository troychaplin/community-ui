import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '../Icon';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface ArrowLinkProps extends Omit<ComponentProps<'a'>, 'children'> {
    href: string;
    children: ReactNode;
    /** Opens in a new tab and shows an up-right arrow */
    external?: boolean;
    /** Read by screen readers after the label of an external link */
    newTabLabel?: string;
    size?: 'small' | 'medium';
}

// A text link with a trailing arrow, for "View group", "All events" and the like
export const ArrowLink = ({
    href,
    children,
    external = false,
    newTabLabel = '(opens in a new tab)',
    size = 'medium',
    className,
    ...rest
}: ArrowLinkProps) => (
    <Link
        href={href}
        className={cx('wpc-arrow-link', `wpc-arrow-link--${size}`, className)}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
    >
        {children}
        {external && <span className="sr-only"> {newTabLabel}</span>}
        <Icon name={external ? 'arrow-up-right' : 'arrow-right'} size={size === 'small' ? 14 : 16} />
    </Link>
);
