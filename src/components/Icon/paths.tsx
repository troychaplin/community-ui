// Outline icon paths on a 24px grid, from Lucide (ISC licence, lucide.dev). Drawn with
// `stroke="currentColor"` by Icon, so an icon takes its text colour.
export const iconPaths = {
    'arrow-right': <path d="M5 12h14m-7-7 7 7-7 7" />,
    'arrow-up-right': <path d="M7 7h10v10M7 17 17 7" />,
    'chevron-down': <path d="m6 9 6 6 6-6" />,
    globe: (
        <>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
        </>
    ),
    'layout-grid': (
        <>
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
        </>
    ),
    'locate-fixed': (
        <>
            <path d="M2 12h3m14 0h3M12 2v3m0 14v3" />
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
    map: (
        <>
            <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
            <path d="M15 5.764v15M9 3.236v15" />
        </>
    ),
    menu: <path d="M4 5h16M4 12h16M4 19h16" />,
    minus: <path d="M5 12h14" />,
    plus: <path d="M5 12h14M12 5v14" />,
    search: (
        <>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.34-4.34" />
        </>
    ),
    x: <path d="M18 6 6 18M6 6l12 12" />,
};
