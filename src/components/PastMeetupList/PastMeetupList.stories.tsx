import type { Meta, StoryObj } from '@storybook/react-vite';
import { pastMeetups } from '../../stories/data/group';
import { PastMeetupList } from './PastMeetupList';

const meta = {
    title: 'Components/Content/Past Meetup List',
    component: PastMeetupList,
    args: { items: pastMeetups },
    decorators: [(Story) => <div style={{ maxWidth: '46rem' }}>{Story()}</div>],
} satisfies Meta<typeof PastMeetupList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutResources: Story = {
    args: { items: pastMeetups.map((item) => ({ ...item, resource: undefined })) },
};
