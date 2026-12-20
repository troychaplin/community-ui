import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/classNames';
import type { spacingClasses } from '../../utils/propClasses';
import './styles.scss';

export interface GridProps extends HTMLAttributes<HTMLElement> {
    /** Columns on wide screens. Tablets show two, phones one. */
    columns?: 2 | 3 | 4;
    gap?: keyof typeof spacingClasses;
    /** `ul` makes a list of cards; give each child an `li` */
    as?: 'div' | 'ul';
    children: ReactNode;
}

// Lays cards out in equal columns that drop to two on tablets and one on phones
export const Grid = ({ columns = 3, gap = 'large', as: Element = 'div', children, className, ...rest }: GridProps) => (
    <Element
        role={Element === 'ul' ? 'list' : undefined}
        className={cx('wpc-grid', `wpc-grid--columns-${columns}`, `wpc-grid--gap-${gap}`, className)}
        {...rest}
    >
        {children}
    </Element>
);
