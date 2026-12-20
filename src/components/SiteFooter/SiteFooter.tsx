import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../Button';
import { LanguageSwitch } from '../LanguageSwitch';
import type { Language } from '../LanguageSwitch';
import { Link } from '../LinkProvider';
import { Logo } from '../Logo';
import { cx } from '../../utils/classNames';
import { regionClasses } from '../../utils/propClasses';
import './styles.scss';

export interface FooterColumn {
    title: string;
    links: { label: string; href: string }[];
}

export interface SiteFooterProps extends Omit<ComponentProps<'footer'>, 'children'> {
    logo?: ReactNode;
    description?: string;
    cta?: { label: string; href: string };
    columns: FooterColumn[];
    languages: Language[];
    currentLanguage: string;
    languageLabel?: string;
    /** The copyright line */
    legal: string;
    /** A second line at the end of the bottom bar */
    note?: string;
}

const stripe = Object.keys(regionClasses).filter((region) => region !== 'north');

// The dark site footer: a strip of region colours, the brand, link columns and the language list
export const SiteFooter = ({
    logo = <Logo size="medium" />,
    description,
    cta,
    columns,
    languages,
    currentLanguage,
    languageLabel = 'Language',
    legal,
    note,
    className,
    ...rest
}: SiteFooterProps) => (
    <footer className={cx('wpc-site-footer', className)} {...rest}>
        <div className="wpc-site-footer__stripe" aria-hidden="true">
            {stripe.map((region) => (
                <span key={region} className={`wpc-site-footer__band wpc-site-footer__band--region-${region}`} />
            ))}
        </div>
        <div className="wpc-site-footer__inner">
            <div className="wpc-site-footer__main">
                <div className="wpc-site-footer__brand">
                    {logo}
                    {description && <p className="wpc-site-footer__description">{description}</p>}
                    {cta && (
                        <Button href={cta.href} variant="outline" size="small" className="wpc-site-footer__cta">
                            {cta.label}
                        </Button>
                    )}
                </div>
                <div className="wpc-site-footer__columns">
                    {columns.map((column) => (
                        <nav key={column.title} aria-label={column.title} className="wpc-site-footer__column">
                            <p className="wpc-site-footer__heading">{column.title}</p>
                            <ul role="list" className="wpc-site-footer__links">
                                {column.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="wpc-site-footer__link">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                    <div className="wpc-site-footer__column">
                        <p className="wpc-site-footer__heading" aria-hidden="true">
                            {languageLabel}
                        </p>
                        <LanguageSwitch
                            languages={languages}
                            current={currentLanguage}
                            variant="full"
                            label={languageLabel}
                        />
                    </div>
                </div>
            </div>
            <div className="wpc-site-footer__bottom">
                <p>{legal}</p>
                {note && <p>{note}</p>}
            </div>
        </div>
    </footer>
);
