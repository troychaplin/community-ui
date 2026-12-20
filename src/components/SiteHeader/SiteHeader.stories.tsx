import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { siteHeader } from '../../stories/data/home';
import { SiteHeader } from './SiteHeader';

const meta = {
    title: 'Components/Navigation/Site Header',
    component: SiteHeader,
    parameters: { layout: 'fullscreen' },
    args: siteHeader,
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnDark: Story = {
    render: (args) => (
        <Section tone="inverse" spacing="none" width="full">
            <SiteHeader {...args} />
        </Section>
    ),
};

export const OnLight: Story = {};

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile1', isRotated: false } },
    render: OnDark.render,
};
