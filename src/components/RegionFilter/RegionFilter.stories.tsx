import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { regionOptions } from '../../stories/data/home';
import { RegionFilter } from './RegionFilter';
import type { RegionFilterProps } from './RegionFilter';

const meta = {
    title: 'Components/Forms/Region Filter',
    component: RegionFilter,
    args: { options: regionOptions, value: 'all', onChange: () => {}, variant: 'responsive' },
} satisfies Meta<typeof RegionFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: RegionFilterProps) => {
    const [value, setValue] = useState(args.value);
    return <RegionFilter {...args} value={value} onChange={setValue} />;
};

export const Responsive: Story = { render: (args) => <Controlled {...args} /> };

export const Tabs: Story = { args: { variant: 'tabs' }, render: (args) => <Controlled {...args} /> };

export const Select: Story = {
    args: { variant: 'select' },
    decorators: [(Story) => <div style={{ maxWidth: '22rem' }}>{Story()}</div>],
    render: (args) => <Controlled {...args} />,
};

export const SelectWithRegion: Story = {
    args: { variant: 'select', value: 'ontario' },
    decorators: [(Story) => <div style={{ maxWidth: '22rem' }}>{Story()}</div>],
    render: (args) => <Controlled {...args} />,
};
