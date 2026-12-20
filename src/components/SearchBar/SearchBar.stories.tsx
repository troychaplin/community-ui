import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Section } from '../Section';
import { SearchBar } from './SearchBar';
import type { SearchBarProps } from './SearchBar';

const meta = {
    title: 'Components/Forms/Search Bar',
    component: SearchBar,
    parameters: { layout: 'fullscreen' },
    args: { value: '', onChange: () => {}, onSubmit: () => {}, onNearMe: () => {} },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// The story owns the value, as an app would
const ControlledSearch = (args: SearchBarProps) => {
    const [value, setValue] = useState(args.value);
    return <SearchBar {...args} value={value} onChange={setValue} />;
};

export const InHero: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <ControlledSearch {...args} />
        </Section>
    ),
};

export const OnLight: Story = {
    render: (args) => (
        <Section tone="tint" spacing="medium">
            <ControlledSearch {...args} />
        </Section>
    ),
};

export const WithoutNearMe: Story = {
    args: { onNearMe: undefined },
    render: InHero.render,
};

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile1', isRotated: false } },
    render: InHero.render,
};
