import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const meta = {
    title: 'Components/Content/Avatar',
    component: Avatar,
    args: { name: 'Elena Rostova', region: 'ontario', size: 'medium' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
    render: (args) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Avatar {...args} size="small" />
            <Avatar {...args} size="medium" />
            <Avatar {...args} size="large" />
        </div>
    ),
};

export const Regions: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: '0.75rem' }}>
            {(['bc', 'prairies', 'ontario', 'quebec', 'atlantic', 'north'] as const).map((region) => (
                <Avatar key={region} {...args} region={region} />
            ))}
        </div>
    ),
};
