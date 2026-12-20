import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { events } from '../../stories/data/home';
import { EventCard } from './EventCard';

const meta = {
    title: 'Components/Cards/Event Card',
    component: EventCard,
    args: events[0],
    decorators: [(Story) => <div style={{ maxWidth: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof EventCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const French: Story = { args: events[3] };

export const InAGrid: Story = {
    decorators: [(Story) => <div style={{ maxWidth: 'none' }}>{Story()}</div>],
    render: () => (
        <Grid columns={4} gap="medium">
            {events.map((event) => (
                <EventCard key={event.href} {...event} />
            ))}
        </Grid>
    ),
};
