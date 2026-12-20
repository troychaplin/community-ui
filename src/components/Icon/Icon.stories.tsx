import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import { iconPaths } from './paths';
import type { IconName } from './Icon';

const meta = {
    title: 'Components/Utilities/Icon',
    component: Icon,
    args: { name: 'arrow-right', size: 24 },
    argTypes: {
        name: { control: 'select', options: Object.keys(iconPaths) },
    },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllIcons: Story = {
    render: (args) => (
        <ul
            role="list"
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(8rem, 1fr))',
                gap: 'var(--wpc--spacing-medium)',
                padding: 0,
                listStyle: 'none',
            }}
        >
            {(Object.keys(iconPaths) as IconName[]).map((name) => (
                <li
                    key={name}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--wpc--spacing-x-small)',
                        color: 'var(--wpc--color-text-strong)',
                        fontSize: 'var(--wpc--font-size-small)',
                    }}
                >
                    <Icon name={name} size={args.size} />
                    {name}
                </li>
            ))}
        </ul>
    ),
};
