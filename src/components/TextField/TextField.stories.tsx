import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Section } from '../Section';
import { TextField } from './TextField';
import type { TextFieldProps } from './TextField';

const meta = {
    title: 'Components/Forms/Text Field',
    component: TextField,
    args: { label: 'Your name', value: '', onChange: () => {}, placeholder: 'Jane Doe' },
    decorators: [(Story) => <div style={{ maxWidth: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: TextFieldProps) => {
    const [value, setValue] = useState(args.value);
    return <TextField {...args} value={value} onChange={setValue} />;
};

export const Default: Story = { render: (args) => <Controlled {...args} /> };

export const WithHint: Story = {
    args: { label: 'Email', type: 'email', placeholder: 'jane@example.ca', hint: 'We only use it to reply.' },
    render: (args) => <Controlled {...args} />,
};

export const Multiline: Story = {
    args: { label: 'Tell us a little about your plans', placeholder: 'Who would you like to bring together?', multiline: true },
    render: (args) => <Controlled {...args} />,
};

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <Controlled {...args} />
        </Section>
    ),
};
