'use client';

import type { ComponentProps } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface SegmentedOption {
    value: string;
    label: string;
    icon?: IconName;
}

export interface SegmentedControlProps extends Omit<ComponentProps<'div'>, 'onChange'> {
    options: SegmentedOption[];
    value: string;
    onChange: (value: string) => void;
    /** Names the group for screen readers, e.g. "View" */
    label: string;
}

// A row of toggle buttons where one is pressed, e.g. the groups' Grid / Map view. Controlled.
export const SegmentedControl = ({ options, value, onChange, label, className, ...rest }: SegmentedControlProps) => (
    <div role="group" aria-label={label} className={cx('wpc-segmented-control', className)} {...rest}>
        {options.map((option) => (
            <button
                key={option.value}
                type="button"
                aria-pressed={option.value === value}
                className="wpc-segmented-control__option"
                onClick={() => onChange(option.value)}
            >
                {option.icon && <Icon name={option.icon} size={16} />}
                {option.label}
            </button>
        ))}
    </div>
);
