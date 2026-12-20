import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from './Grid';

const meta = {
    title: 'Components/Layout/Grid',
    component: Grid,
    args: { columns: 3, gap: 'large', children: null },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

const Box = ({ label }: { label: string }) => (
    <div
        style={{
            padding: 'var(--wpc--spacing-large)',
            borderRadius: 'var(--wpc--radius-lg)',
            background: 'var(--wpc--color-surface-tint)',
            color: 'var(--wpc--color-text-strong)',
        }}
    >
        {label}
    </div>
);

export const ThreeColumns: Story = {
    render: (args) => (
        <Grid {...args}>
            {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
                <Box key={label} label={label} />
            ))}
        </Grid>
    ),
};

export const FourColumns: Story = {
    args: { columns: 4 },
    render: ThreeColumns.render,
};
