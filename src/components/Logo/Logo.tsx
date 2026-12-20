import type { ComponentProps } from 'react';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface LogoProps extends Omit<ComponentProps<'a'>, 'children'> {
    /** The site name beside the mark */
    name?: string;
    href?: string;
    size?: 'medium' | 'large';
}

// The station-ring mark and site name, linking home
export const Logo = ({ name = 'WP Community', href = '/', size = 'large', className, ...rest }: LogoProps) => (
    <Link href={href} className={cx('wpc-logo', `wpc-logo--${size}`, className)} {...rest}>
        <span className="wpc-logo__mark" aria-hidden="true">
            <span className="wpc-logo__dot" />
        </span>
        <span className="wpc-logo__name">{name}</span>
    </Link>
);
