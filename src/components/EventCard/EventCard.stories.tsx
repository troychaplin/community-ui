import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { events } from '../../stories/data/home';
import { EventCard } from './EventCard';

const meta = {
    title: 'Components/Cards/Event Card',
    component: EventCard,
    args: events[0],
    // Card width, unless a story sets `fullWidth` (story decorators nest inside this one, so they can't widen it)
    decorators: [
        (Story, { parameters }) =>
            parameters.fullWidth ? Story() : <div style={{ maxWidth: '20rem' }}>{Story()}</div>,
    ],
} satisfies Meta<typeof EventCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Every string and the date format come from props, so the card takes a translation
export const French: Story = {
    args: {
        href: '/fr/evenements/accessibilite-web',
        title: 'Accessibilité web : les bases',
        date: '2027-01-20',
        timeLabel: 'Mer · 18 h 30',
        group: { code: 'YUL', name: 'Montréal', region: 'quebec' },
        attendees: [{ name: 'Gabriel Bouchard' }, { name: 'Simone Lavoie' }, { name: 'François Tremblay' }],
        attendeeTotal: 57,
        goingLabel: '57 inscrits',
        attendeesLabel: 'Inscrits',
        locale: 'fr-CA',
    },
};

export const InAGrid: Story = {
    parameters: { fullWidth: true },
    render: () => (
        <Grid columns={4} gap="medium">
            {events.map((event) => (
                <EventCard key={event.href} {...event} />
            ))}
        </Grid>
    ),
};
