import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { LanguageSwitch } from '../LanguageSwitch';
import type { Language } from '../LanguageSwitch';
import { Link } from '../LinkProvider';
import { Logo } from '../Logo';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface NavLink {
    label: string;
    href: string;
    /** Marks the link to the current page */
    current?: boolean;
}

export interface SiteHeaderProps extends Omit<ComponentProps<'header'>, 'children'> {
    /** Defaults to the WP Community Logo */
    logo?: ReactNode;
    links: NavLink[];
    languages: Language[];
    currentLanguage: string;
    /** The button at the end of the bar on wide screens */
    cta?: { label: string; href: string };
    /** Whether the MobileMenu this header opens is open */
    menuOpen?: boolean;
    /** Called by the menu button on narrow screens */
    onMenuToggle?: () => void;
    /** The id of the MobileMenu, for aria-controls */
    menuId?: string;
    menuLabel?: string;
    navLabel?: string;
}

// The top bar: logo, main navigation and language switch, with a menu button on narrow screens.
// It has no background of its own, so it takes the section it sits in.
export const SiteHeader = ({
    logo = <Logo />,
    links,
    languages,
    currentLanguage,
    cta,
    menuOpen = false,
    onMenuToggle,
    menuId,
    menuLabel = 'Menu',
    navLabel = 'Main',
    className,
    ...rest
}: SiteHeaderProps) => (
    <header className={cx('wpc-site-header', className)} {...rest}>
        <div className="wpc-site-header__inner">
            {logo}
            <nav aria-label={navLabel} className="wpc-site-header__nav">
                <ul role="list" className="wpc-site-header__links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={link.current ? 'page' : undefined}
                                className={cx('wpc-site-header__link', link.current && 'wpc-site-header__link--current')}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="wpc-site-header__end">
                <LanguageSwitch languages={languages} current={currentLanguage} />
                {cta && (
                    <Button href={cta.href} variant="strong" size="small" className="wpc-site-header__cta">
                        {cta.label}
                    </Button>
                )}
                <button
                    type="button"
                    className="wpc-site-header__menu-button"
                    aria-expanded={menuOpen}
                    aria-controls={menuId}
                    onClick={onMenuToggle}
                >
                    <Icon name="menu" size={20} />
                    <span className="sr-only">{menuLabel}</span>
                </button>
            </div>
        </div>
    </header>
);
