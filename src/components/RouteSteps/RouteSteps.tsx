import type { ComponentProps } from 'react';
import { ArrowLink } from '../ArrowLink';
import { cx } from '../../utils/classNames';
import type { headingLevelClasses, Region } from '../../utils/propClasses';
import './styles.scss';

export interface RouteStep {
    title: string;
    description: string;
    link?: { label: string; href: string };
    /** Colours the step's station and the line to the next one */
    region: Region;
}

export interface RouteStepsProps extends Omit<ComponentProps<'ol'>, 'children'> {
    steps: RouteStep[];
    headingLevel?: keyof typeof headingLevelClasses;
}

// Numbered steps drawn as stations on a line: across on wide screens, down on phones
export const RouteSteps = ({ steps, headingLevel = 3, className, ...rest }: RouteStepsProps) => {
    const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

    return (
        <ol
            className={cx('wpc-route-steps', className)}
            style={{ '--wpc-route-count': steps.length } as ComponentProps<'ol'>['style']}
            {...rest}
        >
            {steps.map((step, index) => (
                <li key={step.title} className={`wpc-route-steps__step wpc-route-steps__step--region-${step.region}`}>
                    <span className="wpc-route-steps__station" aria-hidden="true">
                        {index + 1}
                    </span>
                    <div className="wpc-route-steps__body">
                        <Heading className="wpc-route-steps__title">{step.title}</Heading>
                        <p className="wpc-route-steps__description">{step.description}</p>
                        {step.link && (
                            <ArrowLink href={step.link.href} size="small">
                                {step.link.label}
                            </ArrowLink>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
};
