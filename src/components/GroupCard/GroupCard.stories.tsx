import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { groups } from '../../stories/data/home';
import { GroupCard } from './GroupCard';

const meta = {
    title: 'Components/Cards/Group Card',
    component: GroupCard,
    args: groups[0],
    decorators: [(Story) => <div style={{ maxWidth: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof GroupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Compact: Story = { args: { variant: 'compact' } };

export const AllRegions: Story = {
    decorators: [(Story) => <div style={{ maxWidth: 'none' }}>{Story()}</div>],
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
