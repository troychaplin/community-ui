import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../utils/classNames';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface ChipProps extends ComponentProps<'span'> {
    children: ReactNode;
    /** Colours the chip with a region's tint and text colour */
    region?: Region;
    /** Shows a dot before the label: the region's line colour, or the text colour without one */
    dot?: boolean;
}

// A small uppercase label: a group code, a post category, a status
export const Chip = ({ children, region, dot = false, className, ...rest }: ChipProps) => (
    <span className={cx('wpc-chip', region && `wpc-chip--region-${region}`, className)} {...rest}>
        {dot && <span className="wpc-chip__dot" aria-hidden="true" />}
        {children}
    </span>
);
