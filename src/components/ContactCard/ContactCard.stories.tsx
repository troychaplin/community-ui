import type { Meta, StoryObj } from '@storybook/react-vite';
import { contact } from '../../stories/data/group';
import { ContactCard } from './ContactCard';

const meta = {
    title: 'Components/Cards/Contact Card',
    component: ContactCard,
    args: contact,
    decorators: [(Story) => <div style={{ maxWidth: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof ContactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OneAction: Story = { args: { actions: contact.actions?.slice(0, 1) } };

export const Minimal: Story = { args: { bio: undefined, handle: undefined, actions: undefined } };
