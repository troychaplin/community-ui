import type { Meta, StoryObj } from '@storybook/react-vite';
import { organizers } from '../../stories/data/group';
import { OrganizerList } from './OrganizerList';

const meta = {
    title: 'Components/Cards/Organizer List',
    component: OrganizerList,
    args: organizers,
    decorators: [(Story) => <div style={{ maxWidth: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof OrganizerList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutHandles: Story = {
    args: { people: organizers.people.map((person) => ({ ...person, handle: undefined })), action: undefined },
};
