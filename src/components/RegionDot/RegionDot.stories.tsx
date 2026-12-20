import type { Meta, StoryObj } from '@storybook/react-vite';
import { regionClasses } from '../../utils/propClasses';
import type { Region } from '../../utils/propClasses';
import { RegionDot } from './RegionDot';

const meta = {
    title: 'Components/Content/Region Dot',
    component: RegionDot,
    args: { region: 'ontario', size: 'medium' },
    argTypes: { region: { control: 'select', options: Object.keys(regionClasses) } },
} satisfies Meta<typeof RegionDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllRegions: Story = {
    render: (args) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--wpc--spacing-large)' }}>
            {(Object.keys(regionClasses) as Region[]).map((region) => (
                <span
                    key={region}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--wpc--spacing-x-small)' }}
                >
                    <RegionDot {...args} region={region} />
                    {region}
                </span>
            ))}
        </div>
    ),
};
