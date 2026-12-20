import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateBadge } from './DateBadge';

const meta = {
    title: 'Components/Content/Date Badge',
    component: DateBadge,
    args: { date: '2027-01-14', tone: 'tint', size: 'large' },
} satisfies Meta<typeof DateBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tint: Story = {};

export const Strong: Story = { args: { tone: 'strong' } };

export const Medium: Story = { args: { size: 'medium' } };

export const French: Story = { args: { locale: 'fr-CA', date: '2027-01-20' } };
