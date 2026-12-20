import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { Stat } from './Stat';

const meta = {
    title: 'Components/Content/Stat',
    component: Stat,
    args: { value: '9,400+', label: 'Members', size: 'large' },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};

export const Medium: Story = { args: { size: 'medium', value: '2,140' } };

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <Stat {...args} />
        </Section>
    ),
};
