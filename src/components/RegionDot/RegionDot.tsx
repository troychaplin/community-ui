import type { ComponentProps } from 'react';
import { cx } from '../../utils/classNames';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface RegionDotProps extends ComponentProps<'span'> {
    region: Region;
    size?: 'small' | 'medium';
}

// A decorative dot in a region's line colour. Always pair it with the region's name in text.
export const RegionDot = ({ region, size = 'medium', className, ...rest }: RegionDotProps) => (
    <span
        aria-hidden="true"
        className={cx('wpc-region-dot', `wpc-region-dot--region-${region}`, `wpc-region-dot--${size}`, className)}
        {...rest}
    />
);
