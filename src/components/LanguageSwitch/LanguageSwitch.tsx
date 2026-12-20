import type { ComponentProps } from 'react';
import { Link } from '../LinkProvider';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface Language {
    /** BCP 47 code, e.g. "en" or "fr" */
    code: string;
    /** Short label for the compact switch, e.g. "EN" */
    label: string;
    /** The language's own name, e.g. "Français" */
    name: string;
    /** This page in that language */
    href: string;
}

export interface LanguageSwitchProps extends Omit<ComponentProps<'nav'>, 'children'> {
    languages: Language[];
    /** The code of the page's language */
    current: string;
    /** `compact` shows the short labels in a pill, `full` the languages' names */
    variant?: 'compact' | 'full';
    /** Names the navigation for screen readers */
    label?: string;
}

// Links to the current page in each language, the current one marked
export const LanguageSwitch = ({
    languages,
    current,
    variant = 'compact',
    label = 'Language',
    className,
    ...rest
}: LanguageSwitchProps) => (
    <nav aria-label={label} className={cx('wpc-language-switch', `wpc-language-switch--${variant}`, className)} {...rest}>
        <ul role="list" className="wpc-language-switch__list">
            {languages.map((language) => {
                const isCurrent = language.code === current;
                return (
                    <li key={language.code}>
                        <Link
                            href={language.href}
                            lang={language.code}
                            hrefLang={language.code}
                            aria-current={isCurrent ? 'true' : undefined}
                            className={cx('wpc-language-switch__link', isCurrent && 'wpc-language-switch__link--current')}
                        >
                            {variant === 'compact' && (
                                <>
                                    <span aria-hidden="true">{language.label}</span>
                                    <span className="sr-only">{language.name}</span>
                                </>
                            )}
                            {variant === 'full' && language.name}
                        </Link>
                    </li>
                );
            })}
        </ul>
    </nav>
);
