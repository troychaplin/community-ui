import type { ComponentProps } from 'react';
import { cx, initialsFrom } from '../../utils/classNames';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The person's name; their initials are worked out from it */
    name: string;
    /** Two letters, when the worked-out initials are wrong */
    initials?: string;
    /** Colours the avatar with the region's darker text colour */
    region?: Region;
    size?: 'small' | 'medium' | 'large';
}

// A person's initials in a coloured circle. Decorative: always show the name beside it.
export const Avatar = ({ name, initials, region, size = 'medium', className, ...rest }: AvatarProps) => (
    <span
        aria-hidden="true"
        className={cx('wpc-avatar', `wpc-avatar--${size}`, region && `wpc-avatar--region-${region}`, className)}
        {...rest}
    >
        {initials ?? initialsFrom(name)}
    </span>
);
