import type { ComponentProps, CSSProperties } from 'react';
import { Link } from '../LinkProvider';
import { RegionDot } from '../RegionDot';
import { cx } from '../../utils/classNames';
import type { Region } from '../../utils/propClasses';
import './styles.scss';

export interface MapStation {
    id: string;
    name: string;
    /** The station code shown under the name, e.g. "YOW" */
    code: string;
    /** Position on the map's own grid (`width` × `height`) */
    x: number;
    y: number;
    /** Which side of the station the label sits */
    label?: 'above' | 'below';
    /** Drawn as a larger interchange */
    featured?: boolean;
    /** Links the label to the group */
    href?: string;
}

export interface MapLine {
    id: string;
    region: Region;
    /** An SVG path on the map's grid, e.g. "M110 330 L180 260 L340 260" */
    path: string;
}

export interface MapCallout {
    /** Top-left corner on the map's grid */
    x: number;
    y: number;
    eyebrow: string;
    title: string;
    meta?: string;
    href?: string;
}

export interface NetworkMapProps extends Omit<ComponentProps<'figure'>, 'children'> {
    stations: MapStation[];
    lines: MapLine[];
    /** The grid the stations, lines and callout are placed on; the map scales to its container */
    width?: number;
    height?: number;
    /** Names the map for screen readers */
    label: string;
    legend?: { region: Region; label: string }[];
    legendLabel?: string;
    callout?: MapCallout;
    /** A station to circle, e.g. the next meetup's */
    highlight?: string;
}

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

// The transit-style map of meetup groups: region lines joining station labels. Data driven, so the
// same component draws any country.
export const NetworkMap = ({
    stations,
    lines,
    width = 1440,
    height = 420,
    label,
    legend,
    legendLabel = 'Regions',
    callout,
    highlight,
    className,
    style,
    ...rest
}: NetworkMapProps) => {
    const highlighted = stations.find((station) => station.id === highlight);

    return (
        <figure
            aria-label={label}
            className={cx('wpc-network-map', className)}
            style={{ aspectRatio: `${width} / ${height}`, ...style } as CSSProperties}
            {...rest}
        >
            <svg className="wpc-network-map__drawing" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
                {lines.map((line) => (
                    <path
                        key={line.id}
                        d={line.path}
                        className={`wpc-network-map__line wpc-network-map__line--region-${line.region}`}
                    />
                ))}
                {highlighted && (
                    <circle cx={highlighted.x} cy={highlighted.y} r={16} className="wpc-network-map__highlight" />
                )}
                {stations.map((station) => (
                    <circle
                        key={station.id}
                        cx={station.x}
                        cy={station.y}
                        r={station.featured ? 11 : 7}
                        className={cx('wpc-network-map__station', station.featured && 'wpc-network-map__station--featured')}
                    />
                ))}
            </svg>

            <ul role="list" className="wpc-network-map__labels">
                {stations.map((station) => {
                    const content = (
                        <>
                            <span className="wpc-network-map__name">{station.name}</span>
                            <span className="wpc-network-map__code">{station.code}</span>
                        </>
                    );
                    return (
                        <li
                            key={station.id}
                            className={`wpc-network-map__label wpc-network-map__label--${station.label ?? 'below'}`}
                            style={{ left: percent(station.x, width), top: percent(station.y, height) }}
                        >
                            {station.href && (
                                <Link href={station.href} className="wpc-network-map__label-link">
                                    {content}
                                </Link>
                            )}
                            {!station.href && content}
                        </li>
                    );
                })}
            </ul>

            {callout && (
                <div
                    className="wpc-network-map__callout"
                    style={{ left: percent(callout.x, width), top: percent(callout.y, height) }}
                >
                    <span className="wpc-network-map__callout-eyebrow">{callout.eyebrow}</span>
                    <span className="wpc-network-map__callout-title">
                        {callout.href && <Link href={callout.href}>{callout.title}</Link>}
                        {!callout.href && callout.title}
                    </span>
                    {callout.meta && <span className="wpc-network-map__callout-meta">{callout.meta}</span>}
                </div>
            )}

            {legend && (
                <figcaption className="wpc-network-map__legend">
                    <span className="sr-only">{legendLabel}</span>
                    <ul role="list" className="wpc-network-map__legend-list">
                        {legend.map((item) => (
                            <li key={item.region} className="wpc-network-map__legend-item">
                                <RegionDot region={item.region} />
                                {item.label}
                            </li>
                        ))}
                    </ul>
                </figcaption>
            )}
        </figure>
    );
};
