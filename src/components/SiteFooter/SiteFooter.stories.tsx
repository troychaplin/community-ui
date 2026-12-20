import type { Meta, StoryObj } from '@storybook/react-vite';
import { siteFooter } from '../../stories/data/home';
import { SiteFooter } from './SiteFooter';

const meta = {
    title: 'Components/Navigation/Site Footer',
    component: SiteFooter,
    parameters: { layout: 'fullscreen' },
    args: siteFooter,
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };
