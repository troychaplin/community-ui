import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { ArrowLink } from './ArrowLink';

const meta = {
    title: 'Components/Actions/Arrow Link',
    component: ArrowLink,
    args: { href: '#group', children: 'View group' },
} satisfies Meta<typeof ArrowLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'small', children: 'Browse groups' } };

export const External: Story = {
    args: { href: 'https://www.meetup.com', external: true, children: 'Visit group page' },
};

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <ArrowLink {...args}>Open map</ArrowLink>
        </Section>
    ),
};
