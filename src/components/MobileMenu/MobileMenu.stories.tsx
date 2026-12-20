import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Section } from '../Section';
import { SiteHeader } from '../SiteHeader';
import { mobileMenu, siteHeader } from '../../stories/data/home';
import { MobileMenu } from './MobileMenu';

const meta = {
    title: 'Components/Navigation/Mobile Menu',
    component: MobileMenu,
    parameters: {
        layout: 'fullscreen',
        // The menu covers the viewport, so each story gets its own frame in the docs
        docs: { story: { inline: false, iframeHeight: 760 } },
    },
    globals: { viewport: { value: 'mobile1', isRotated: false } },
    args: { ...mobileMenu, open: true, onClose: () => {} },
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};

// The header's menu button opens it; Escape or the close button closes it
const WithHeaderDemo = () => {
    const [open, setOpen] = useState(false);
    return (
        <Section tone="inverse" spacing="none" width="full">
            <SiteHeader {...siteHeader} menuId="site-menu" menuOpen={open} onMenuToggle={() => setOpen(true)} />
            <MobileMenu {...mobileMenu} id="site-menu" open={open} onClose={() => setOpen(false)} />
        </Section>
    );
};

export const WithHeader: Story = {
    args: { open: false },
    render: () => <WithHeaderDemo />,
};
