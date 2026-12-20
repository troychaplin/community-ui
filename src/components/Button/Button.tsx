import type { ComponentProps, ReactNode } from 'react';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import type { buttonVariantClasses, sizeClasses } from '../../utils/propClasses';
import './styles.scss';

interface ButtonBaseProps {
    /** `primary` for the main action, `strong` for a dark (or, in a dark section, white) button,
     * `outline` and `subtle` for secondary actions */
    variant?: keyof typeof buttonVariantClasses;
    size?: keyof typeof sizeClasses;
    /** Shown before the label, usually an Icon */
    iconStart?: ReactNode;
    /** Shown after the label, usually an Icon */
    iconEnd?: ReactNode;
    /** Fills its container's width */
    fullWidth?: boolean;
    children: ReactNode;
    className?: string;
}

type ButtonAsButton = ButtonBaseProps &
    Omit<ComponentProps<'button'>, keyof ButtonBaseProps> & { href?: undefined };
type ButtonAsLink = ButtonBaseProps & Omit<ComponentProps<'a'>, keyof ButtonBaseProps> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

// A button, or a link styled as one when it has an `href`
export const Button = ({
    variant = 'primary',
    size = 'medium',
    iconStart,
    iconEnd,
    fullWidth = false,
    children,
    className,
    ...rest
}: ButtonProps) => {
    const classes = cx(
        'wpc-button',
        `wpc-button--${variant}`,
        `wpc-button--${size}`,
        fullWidth && 'wpc-button--full-width',
        className,
    );
    const content = (
        <>
            {iconStart}
            <span className="wpc-button__label">{children}</span>
            {iconEnd}
        </>
    );

    if (rest.href !== undefined) {
        return (
            <Link className={classes} {...(rest as ComponentProps<'a'>)}>
                {content}
            </Link>
        );
    }

    const { type = 'button', ...buttonRest } = rest as ComponentProps<'button'>;
    return (
        <button type={type} className={classes} {...buttonRest}>
            {content}
        </button>
    );
};
