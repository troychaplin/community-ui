import type { ComponentProps } from 'react';
import { Icon } from '../Icon';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface BreadcrumbItem {
    label: string;
    /** Leave off the last item: it is the current page */
    href?: string;
}

export interface BreadcrumbsProps extends ComponentProps<'nav'> {
    items: BreadcrumbItem[];
    /** Names the navigation for screen readers */
    label?: string;
}

// The trail from the groups directory down to the current page
export const Breadcrumbs = ({ items, label = 'Breadcrumb', className, ...rest }: BreadcrumbsProps) => (
    <nav aria-label={label} className={cx('wpc-breadcrumbs', className)} {...rest}>
        <ol className="wpc-breadcrumbs__list">
            {items.map((item, index) => {
                const current = index === items.length - 1;

                return (
                    <li key={`${item.label}-${index}`} className="wpc-breadcrumbs__item">
                        {current || !item.href ? (
                            <span
                                className={cx('wpc-breadcrumbs__label', current && 'wpc-breadcrumbs__label--current')}
                                aria-current={current ? 'page' : undefined}
                            >
                                {item.label}
                            </span>
                        ) : (
                            <Link href={item.href} className="wpc-breadcrumbs__link">
                                {item.label}
                            </Link>
                        )}
                        {!current && <Icon name="chevron-right" size={14} className="wpc-breadcrumbs__separator" />}
                    </li>
                );
            })}
        </ol>
    </nav>
);
