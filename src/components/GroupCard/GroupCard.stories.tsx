import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { groups } from '../../stories/data/home';
import { GroupCard } from './GroupCard';

const meta = {
    title: 'Components/Cards/Group Card',
    component: GroupCard,
    args: groups[0],
    // Card width, unless a story sets `fullWidth` (story decorators nest inside this one, so they can't widen it)
    decorators: [
        (Story, { parameters }) =>
            parameters.fullWidth ? Story() : <div style={{ maxWidth: '24rem' }}>{Story()}</div>,
    ],
} satisfies Meta<typeof GroupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Compact: Story = { args: { variant: 'compact' } };

export const WithBadge: Story = { args: { badge: 'New' } };

export const AllRegions: Story = {
    parameters: { fullWidth: true },
    render: () => (
        <Grid columns={3}>
            {groups.map((group) => (
                <GroupCard key={group.href} {...group} />
            ))}
        </Grid>
    ),
};

export const CompactList: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 'var(--wpc--spacing-small)' }}>
            {groups.slice(0, 4).map((group) => (
                <GroupCard key={group.href} {...group} variant="compact" />
            ))}
        </div>
    ),
};
