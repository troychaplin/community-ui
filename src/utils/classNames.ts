// Joins the truthy class names, or returns undefined when there are none, so React leaves the
// attribute off
export const cx = (...classes: Array<string | false | null | undefined>): string | undefined => {
    const value = classes.filter(Boolean).join(' ');
    return value || undefined;
};

// Two-letter initials from a name: "Elena Rostova" → "ER"
export const initialsFrom = (name: string): string =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
