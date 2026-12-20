import type { Meta, StoryObj } from '@storybook/react-vite';
import { AvatarStack } from './AvatarStack';

const meta = {
    title: 'Components/Content/Avatar Stack',
    component: AvatarStack,
    args: {
        label: 'Attending',
        people: [{ name: 'Elena Rostova' }, { name: 'Marcus Chen' }, { name: 'Amira Said' }],
        total: 38,
        size: 'small',
    },
} satisfies Meta<typeof AvatarStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Medium: Story = { args: { size: 'medium' } };

export const NoOverflow: Story = { args: { total: undefined } };

export const RegionColours: Story = {
    args: {
        total: undefined,
        max: 5,
        people: [
            { name: 'Aiko Kato', region: 'bc' },
            { name: 'Ben Holt', region: 'prairies' },
            { name: 'Lena Tran', region: 'ontario' },
            { name: 'Simone Lavoie', region: 'quebec' },
            { name: 'Callum MacNeil', region: 'atlantic' },
        ],
    },
};
