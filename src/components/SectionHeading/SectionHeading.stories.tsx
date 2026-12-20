import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowLink } from '../ArrowLink';
import { SectionHeading } from './SectionHeading';

const meta = {
    title: 'Components/Layout/Section Heading',
    component: SectionHeading,
    args: {
        eyebrow: 'Departures',
        title: 'Upcoming meetups',
        level: 2,
    },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAction: Story = {
    args: { action: <ArrowLink href="#events">All events</ArrowLink> },
};

export const WithDescription: Story = {
    args: {
        eyebrow: 'Stations',
        title: 'Local meetup groups',
        description: "Every group is run by local volunteers. Drop in once, or become a regular — there's always a seat.",
    },
};
