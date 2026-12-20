import type { Meta, StoryObj } from '@storybook/react-vite';
import { regionClasses } from '../../utils/propClasses';
import { Chip } from './Chip';

const meta = {
    title: 'Components/Content/Chip',
    component: Chip,
    args: { children: 'YOW · Ottawa', region: 'ontario' },
    argTypes: { region: { control: 'select', options: [undefined, ...Object.keys(regionClasses)] } },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Region: Story = {};

export const Neutral: Story = { args: { region: undefined, children: 'EN · FR' } };

export const WithDot: Story = { args: { dot: true, children: 'Ontario line' } };

export const AllRegions: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--wpc--spacing-x-small)' }}>
            <Chip region="bc">YVR · Vancouver</Chip>
            <Chip region="prairies">YYC · Calgary</Chip>
            <Chip region="ontario">YYZ · Toronto</Chip>
            <Chip region="quebec">YUL · Montréal</Chip>
            <Chip region="atlantic">YHZ · Halifax</Chip>
            <Chip region="north">YZF · Yellowknife</Chip>
        </div>
    ),
};
