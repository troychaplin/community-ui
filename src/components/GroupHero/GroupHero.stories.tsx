import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from '../Breadcrumbs';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { NextMeetupCard } from '../NextMeetupCard';
import { SiteHeader } from '../SiteHeader';
import { siteHeader } from '../../stories/data/home';
import { breadcrumbs, groupHero, nextMeetup } from '../../stories/data/group';
import { GroupHero } from './GroupHero';

const meta = {
    title: 'Components/Sections/Group Hero',
    component: GroupHero,
    parameters: { layout: 'fullscreen' },
    args: {
        ...groupHero,
        breadcrumbs: <Breadcrumbs items={breadcrumbs} />,
        actions: (
            <>
                <Button href="https://www.meetup.com" iconEnd={<Icon name="arrow-up-right" size={16} />}>
                    Join on Meetup.com
                </Button>
                <Button href="/slack/wpcanada" variant="outline">
                    #wpcanada on Slack
                </Button>
            </>
        ),
        aside: <NextMeetupCard {...nextMeetup} elevated />,
    },
} satisfies Meta<typeof GroupHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHeader: Story = {
    args: { header: <SiteHeader {...siteHeader} /> },
};

export const Quebec: Story = {
    args: {
        code: 'YUL',
        title: 'WordPress Montréal',
        region: 'quebec',
        badges: [{ label: 'Québec line', tone: 'region' }, { label: 'Hybrid' }],
        aside: undefined,
    },
};

export const Minimal: Story = {
    args: { badges: undefined, description: undefined, actions: undefined, aside: undefined, stats: undefined },
};
