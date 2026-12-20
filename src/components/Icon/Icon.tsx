import type { SVGProps } from 'react';
import { cx } from '../../utils/classNames';
import { iconPaths } from './paths';
import './styles.scss';

export type IconName = keyof typeof iconPaths;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
    /** Which icon to draw */
    name: IconName;
    /** Width and height in pixels */
    size?: number;
    /** Accessible name. Without one the icon is decorative and hidden from assistive tech. */
    label?: string;
}

// An outline icon drawn in its text colour
export const Icon = ({ name, size = 20, label, className, ...rest }: IconProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cx('wpc-icon', className)}
        {...rest}
    >
        {iconPaths[name]}
    </svg>
);
