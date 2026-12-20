import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SegmentedControl } from './SegmentedControl';
import type { SegmentedControlProps } from './SegmentedControl';

const meta = {
    title: 'Components/Forms/Segmented Control',
    component: SegmentedControl,
    args: {
        label: 'View',
        value: 'grid',
        onChange: () => {},
        options: [
            { value: 'grid', label: 'Grid', icon: 'layout-grid' },
            { value: 'map', label: 'Map', icon: 'map' },
        ],
    },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: SegmentedControlProps) => {
    const [value, setValue] = useState(args.value);
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
};

export const ViewToggle: Story = { render: (args) => <Controlled {...args} /> };

export const TextOnly: Story = {
    args: {
        label: 'Show',
        value: 'upcoming',
        options: [
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'past', label: 'Past' },
        ],
    },
    render: (args) => <Controlled {...args} />,
};
