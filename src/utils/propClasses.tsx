import { wpcTokenKeys } from '../styles/c2b/wpc-tokens';

// Shared prop option sets. Derive prop types from them with `keyof typeof` so the two can't drift.

export const maxWidthClasses = {
    alignsmall: 'alignsmall',
    aligncontent: 'aligncontent',
    alignwide: 'alignwide',
    alignfull: 'alignfull',
};

export const elementClasses = {
    div: 'div',
    section: 'section',
    header: 'header',
    main: 'main',
    footer: 'footer',
    article: 'article',
    nav: 'nav',
    aside: 'aside',
    ul: 'ul',
    ol: 'ol',
};

export const colorClasses = {
    ...wpcTokenKeys.color,
};

export const spacingClasses = {
    none: 'none',
    ...wpcTokenKeys.spacing,
};

export const borderRadiusClasses = {
    none: 'none',
    ...wpcTokenKeys.radius,
};

export const justifyClasses = {
    start: 'start',
    end: 'end',
    center: 'center',
};

// Flex main-axis alignment (justify-content). Distinct from justifyClasses, the narrower
// {start, end, center} set.
export const flexJustifyClasses = {
    start: 'start',
    center: 'center',
    end: 'end',
    'space-between': 'space-between',
};

// Flex cross-axis alignment (align-items).
export const flexAlignClasses = {
    start: 'start',
    center: 'center',
    end: 'end',
    stretch: 'stretch',
};

// Meetup regions. Each has a line colour, a darker text colour and a tint
// (--wpc--color-region-{name}, -text, -tint).
export const regionClasses = {
    bc: 'bc',
    prairies: 'prairies',
    ontario: 'ontario',
    quebec: 'quebec',
    atlantic: 'atlantic',
    north: 'north',
};

export type Region = keyof typeof regionClasses;

// Button and button-like controls
export const buttonVariantClasses = {
    primary: 'primary',
    strong: 'strong',
    outline: 'outline',
    subtle: 'subtle',
};

export const sizeClasses = {
    small: 'small',
    medium: 'medium',
    large: 'large',
};

// Section colour schemes. `inverse` re-declares the colour roles for a dark section.
export const sectionToneClasses = {
    default: 'default',
    tint: 'tint',
    inverse: 'inverse',
};

export const headingLevelClasses = {
    2: 'h2',
    3: 'h3',
    4: 'h4',
};
