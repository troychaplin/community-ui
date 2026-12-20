import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { Logo } from './Logo';

const meta = {
    title: 'Components/Navigation/Logo',
    component: Logo,
    args: { name: 'WP Community', href: '/', size: 'large' },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Medium: Story = { args: { size: 'medium' } };

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <Logo {...args} />
        </Section>
    ),
};
