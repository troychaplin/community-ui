import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface StatProps extends ComponentProps<'div'> {
    value: ReactNode;
    label: ReactNode;
    size?: 'medium' | 'large';
}

// A figure with its label: members, events a month, the year a group started
export const Stat = ({ value, label, size = 'large', className, ...rest }: StatProps) => (
    <div className={cx('wpc-stat', `wpc-stat--${size}`, className)} {...rest}>
        <span className="wpc-stat__value">{value}</span>
        <span className="wpc-stat__label">{label}</span>
    </div>
);
