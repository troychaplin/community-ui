import {
    Accessibility,
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    CalendarPlus,
    ChevronDown,
    ChevronRight,
    Clock,
    Code,
    Coffee,
    FileText,
    Globe,
    Hash,
    LayoutGrid,
    LocateFixed,
    Map as MapIcon,
    MapPin,
    Menu,
    Minus,
    Play,
    Plus,
    Presentation,
    Search,
    Video,
    Wrench,
    X,
} from 'lucide-react';
import type { SVGProps } from 'react';
import { cx } from '../../utils/classNames';
import './styles.scss';

// The Lucide icon behind each name. Adding an icon is one entry here: IconName follows the keys.
export const icons = {
    accessibility: Accessibility,
    'arrow-right': ArrowRight,
    'arrow-up-right': ArrowUpRight,
    'calendar-days': CalendarDays,
    'calendar-plus': CalendarPlus,
    'chevron-down': ChevronDown,
    'chevron-right': ChevronRight,
    clock: Clock,
    code: Code,
    coffee: Coffee,
    'file-text': FileText,
    globe: Globe,
    hash: Hash,
    'layout-grid': LayoutGrid,
    'locate-fixed': LocateFixed,
    map: MapIcon,
    'map-pin': MapPin,
    menu: Menu,
    minus: Minus,
    play: Play,
    plus: Plus,
    presentation: Presentation,
    search: Search,
    video: Video,
    wrench: Wrench,
    x: X,
};

export type IconName = keyof typeof icons;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'ref'> {
    /** Which icon to draw */
    name: IconName;
    /** Width and height in pixels */
    size?: number;
    /** Accessible name. Without one the icon is decorative and hidden from assistive tech. */
    label?: string;
}

// An outline icon drawn in its text colour (Lucide strokes in currentColor)
export const Icon = ({ name, size = 20, label, className, ...rest }: IconProps) => {
    const LucideIcon = icons[name];

    return (
        <LucideIcon
            size={size}
            focusable="false"
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            className={cx('wpc-icon', className)}
            {...rest}
        />
    );
};
