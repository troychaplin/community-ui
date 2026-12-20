import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon';
import { Section } from '../Section';
import { Button } from './Button';

const meta = {
    title: 'Components/Actions/Button',
    component: Button,
    args: { children: 'Find meetups', variant: 'primary', size: 'medium' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--wpc--spacing-small)' } as const;

export const Primary: Story = {};

export const Variants: Story = {
    render: (args) => (
        <div style={row}>
            <Button {...args} variant="primary">Primary</Button>
            <Button {...args} variant="strong">Strong</Button>
            <Button {...args} variant="outline">Outline</Button>
            <Button {...args} variant="subtle">Subtle</Button>
        </div>
    ),
};

export const Sizes: Story = {
    render: (args) => (
        <div style={row}>
            <Button {...args} size="small">Small</Button>
            <Button {...args} size="medium">Medium</Button>
            <Button {...args} size="large">Large</Button>
        </div>
    ),
};

export const WithIcons: Story = {
    render: (args) => (
        <div style={row}>
            <Button {...args} iconEnd={<Icon name="arrow-right" size={16} />}>Find meetups</Button>
            <Button {...args} variant="subtle" iconStart={<Icon name="locate-fixed" size={16} />}>
                Near me
            </Button>
        </div>
    ),
};

export const AsLink: Story = {
    args: { href: '#groups', children: 'View all 17 groups', variant: 'outline' },
};

// In a dark section the colour roles flip: `strong` turns white, `outline` and `subtle` lighten
export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <div style={row}>
                <Button {...args} variant="primary">Primary</Button>
                <Button {...args} variant="strong">Strong</Button>
                <Button {...args} variant="outline">Outline</Button>
                <Button {...args} variant="subtle">Subtle</Button>
            </div>
        </Section>
    ),
};
