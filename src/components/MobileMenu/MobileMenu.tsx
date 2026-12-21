'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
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
    cta?: { label: string; href: string };
    closeLabel?: string;
    navLabel?: string;
    className?: string;
}

const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// The elements Tab can reach inside the menu, skipping any that aren't rendered
const focusableIn = (root: HTMLElement) =>
    Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((element) => element.getClientRects().length > 0);

// The full-screen navigation the SiteHeader's menu button opens on narrow screens. Controlled:
// the app owns `open`.
export const MobileMenu = ({
    open,
    onClose,
    id,
    logo = <Logo />,
    links,
    cta,
    closeLabel = 'Close menu',
    navLabel = 'Main',
    className,
}: MobileMenuProps) => {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    // The latest onClose, so a parent passing a new function each render doesn't re-run the effect
    // below and pull focus back to the close button
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!open) return;

        const dialog = dialogRef.current;
        const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        closeRef.current?.focus();

        // Escape closes; Tab and Shift+Tab wrap around inside the menu
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onCloseRef.current();
                return;
            }

            if (event.key !== 'Tab' || !dialog) return;

            const focusable = focusableIn(dialog);
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement;
            const outside = !dialog.contains(active);

            if (event.shiftKey && (active === first || outside)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (active === last || outside)) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKeyDown);

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            // Back to the menu button that opened it (the control naming this menu in
            // aria-controls), or to whatever had focus before
            const trigger = id ? document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(id)}"]`) : null;
            (trigger ?? previous)?.focus();
        };
    }, [open, id]);

    if (!open) return null;

    return (
        <div
            ref={dialogRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label={navLabel}
            className={cx('wpc-mobile-menu', className)}
        >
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
            {cta && (
                <div className="wpc-mobile-menu__footer">
                    <Button href={cta.href} variant="strong" size="large" fullWidth>
                        {cta.label}
                    </Button>
                </div>
            )}
        </div>
    );
};
