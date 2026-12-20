import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Link } from './Link';
import { LinkProvider } from './LinkProvider';

const meta = {
    title: 'Components/Utilities/Link Provider',
    component: LinkProvider,
    parameters: {
        docs: {
            description: {
                component:
                    "Supplies a router's link component to every component that renders a link. Components render `Link` from `LinkProvider`, which is a plain `<a>` without a provider. An app wraps its tree in `LinkProvider` with its router's link (React Router's `Link`, `next/link`…).",
            },
        },
    },
} satisfies Meta<typeof LinkProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

// Stands in for a router's Link. The dashed outline shows which links went through it.
const MockRouterLink = ({ children, style, ...rest }: ComponentProps<'a'>) => (
    <a
        {...rest}
        data-router-link=""
        style={{ ...style, outline: '2px dashed var(--wpc--color-primary)', outlineOffset: '4px' }}
    >
        {children}
    </a>
);

const Links = () => (
    <p style={{ display: 'flex', gap: 'var(--wpc--spacing-large)' }}>
        <Link href="#first">First link</Link>
        <Link href="#second">Second link</Link>
    </p>
);

export const PlainAnchors: Story = {
    name: 'Without a provider (plain anchors)',
    args: { component: MockRouterLink, children: null },
    render: () => <Links />,
};

export const WithRouterLink: Story = {
    name: 'With a router link',
    args: { component: MockRouterLink, children: null },
    render: (args) => (
        <LinkProvider component={args.component}>
            <Links />
        </LinkProvider>
    ),
};
