import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { LanguageSwitch } from './LanguageSwitch';

const meta = {
    title: 'Components/Navigation/Language Switch',
    component: LanguageSwitch,
    args: {
        current: 'en',
        variant: 'compact',
        languages: [
            { code: 'en', label: 'EN', name: 'English', href: '/en' },
            { code: 'fr', label: 'FR', name: 'Français', href: '/fr' },
        ],
    },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {};

export const Full: Story = { args: { variant: 'full' } };

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <LanguageSwitch {...args} />
        </Section>
    ),
};
