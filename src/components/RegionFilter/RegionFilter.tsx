'use client';

import { useId } from 'react';
import type { ComponentProps } from 'react';
import { Icon } from '../Icon';
import { RegionDot } from '../RegionDot';
import { cx } from '../../utils/classNames';
import { regionClasses } from '../../utils/propClasses';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface RegionOption {
    value: string;
    label: string;
    /** Shows the region's dot; leave out for "All regions" */
    region?: Region;
}

export interface RegionFilterProps extends Omit<ComponentProps<'div'>, 'onChange'> {
    options: RegionOption[];
    value: string;
    onChange: (value: string) => void;
    /** Names the filter; shown above the select */
    label?: string;
    /** `tabs` for a row of pills, `select` for a dropdown, `responsive` for tabs on wide screens and
     * a dropdown on phones */
    variant?: 'tabs' | 'select' | 'responsive';
}

const stripe = Object.keys(regionClasses).filter((region) => region !== 'north') as Region[];

// Filters the groups by province or region. Controlled: the app owns `value`.
export const RegionFilter = ({
    options,
    value,
    onChange,
    label = 'Province or region',
    variant = 'responsive',
    className,
    ...rest
}: RegionFilterProps) => {
    const selectId = useId();
    const selected = options.find((option) => option.value === value);

    return (
        <div className={cx('wpc-region-filter', `wpc-region-filter--${variant}`, className)} {...rest}>
            {variant !== 'select' && (
                <div role="group" aria-label={label} className="wpc-region-filter__tabs">
                    {options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            aria-pressed={option.value === value}
                            className="wpc-region-filter__tab"
                            onClick={() => onChange(option.value)}
                        >
                            {option.region && <RegionDot region={option.region} />}
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
            {variant !== 'tabs' && (
                <div className="wpc-region-filter__select-field">
                    <label htmlFor={selectId} className="wpc-region-filter__label">
                        {label}
                    </label>
                    <div
                        className={cx(
                            'wpc-region-filter__control',
                            !selected?.region && 'wpc-region-filter__control--stripe',
                        )}
                    >
                        <span className="wpc-region-filter__marker" aria-hidden="true">
                            {selected?.region && <RegionDot region={selected.region} />}
                            {!selected?.region &&
                                stripe.map((region) => (
                                    <span
                                        key={region}
                                        className={`wpc-region-filter__bar wpc-region-filter__bar--region-${region}`}
                                    />
                                ))}
                        </span>
                        <select
                            id={selectId}
                            className="wpc-region-filter__select"
                            value={value}
                            onChange={(event) => onChange(event.target.value)}
                        >
                            {options.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <Icon name="chevron-down" size={20} className="wpc-region-filter__chevron" />
                    </div>
                </div>
            )}
        </div>
    );
};
