import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Section } from '../Section';
import { provinces } from '../../stories/data/home';
import { SelectField } from './SelectField';
import type { SelectFieldProps } from './SelectField';

const meta = {
    title: 'Components/Forms/Select Field',
    component: SelectField,
    args: { label: 'Province or territory', value: 'on', onChange: () => {}, options: provinces },
    decorators: [(Story) => <div style={{ maxWidth: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof SelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: SelectFieldProps) => {
    const [value, setValue] = useState(args.value);
    return <SelectField {...args} value={value} onChange={setValue} />;
};

export const Default: Story = { render: (args) => <Controlled {...args} /> };

export const WithPlaceholder: Story = {
    args: { value: '', placeholder: 'Choose a province' },
    render: (args) => <Controlled {...args} />,
};

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <Controlled {...args} />
        </Section>
    ),
};
