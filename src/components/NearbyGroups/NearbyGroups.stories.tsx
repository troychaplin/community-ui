import type { Meta, StoryObj } from '@storybook/react-vite';
import { nearbyGroups } from '../../stories/data/group';
import { NearbyGroups } from './NearbyGroups';

const meta = {
    title: 'Components/Sections/Nearby Groups',
    component: NearbyGroups,
    args: { items: nearbyGroups },
} satisfies Meta<typeof NearbyGroups>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ThreeStops: Story = { args: { items: nearbyGroups.slice(1, 4) } };

export const Phone: Story = {
    globals: { viewport: { value: 'mobile1', isRotated: false } },
};
