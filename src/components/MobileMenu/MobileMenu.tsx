'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { LanguageSwitch } from '../LanguageSwitch';
import type { Language } from '../LanguageSwitch';
import { Link } from '../LinkProvider';
import { Logo } from '../Logo';
import type { NavLink } from '../SiteHeader';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface MobileMenuProps {
    open: boolean;
    /** Called by the close button and the Escape key */
    onClose: () => void;
    /** Matches the SiteHeader's menuId */
    id?: string;
    logo?: ReactNode;
    links: NavLink[];
    languages: Language[];
    currentLanguage: string;
    cta?: { label: string; href: string };
    closeLabel?: string;
    navLabel?: string;
    className?: string;
}

// The full-screen navigation the SiteHeader's menu button opens on narrow screens. Controlled:
// the app owns `open`.
export const MobileMenu = ({
    open,
    onClose,
    id,
    logo = <Logo />,
    links,
    languages,
    currentLanguage,
    cta,
    closeLabel = 'Close menu',
    navLabel = 'Main',
    className,
}: MobileMenuProps) => {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div id={id} role="dialog" aria-modal="true" aria-label={navLabel} className={cx('wpc-mobile-menu', className)}>
            <div className="wpc-mobile-menu__bar">
                {logo}
                <button ref={closeRef} type="button" className="wpc-mobile-menu__close" onClick={onClose}>
                    <Icon name="x" size={20} />
                    <span className="sr-only">{closeLabel}</span>
                </button>
            </div>
            <nav aria-label={navLabel} className="wpc-mobile-menu__nav">
                <ul role="list" className="wpc-mobile-menu__links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={link.current ? 'page' : undefined}
                                className="wpc-mobile-menu__link"
                            >
                                {link.label}
                                <Icon name="arrow-right" size={22} />
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="wpc-mobile-menu__footer">
                {cta && (
                    <Button href={cta.href} variant="strong" size="large" fullWidth>
                        {cta.label}
                    </Button>
                )}
                <LanguageSwitch
                    languages={languages}
                    current={currentLanguage}
                    className="wpc-mobile-menu__languages"
                />
            </div>
        </div>
    );
};
