import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { nextMeetup } from '../../stories/data/group';
import { NextMeetupCard } from './NextMeetupCard';

const meta = {
    title: 'Components/Cards/Next Meetup Card',
    component: NextMeetupCard,
    args: nextMeetup,
    decorators: [(Story) => <div style={{ maxWidth: '26.25rem' }}>{Story()}</div>],
} satisfies Meta<typeof NextMeetupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnDark: Story = {
    args: { elevated: true },
    parameters: { layout: 'fullscreen' },
    decorators: [
        (Story) => (
            <Section tone="inverse">
                <div style={{ maxWidth: '26.25rem' }}>{Story()}</div>
            </Section>
        ),
    ],
};

export const Minimal: Story = {
    args: { details: undefined, attendees: undefined, goingLabel: undefined, calendar: undefined },
};
