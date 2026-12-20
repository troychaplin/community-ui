import type { Meta, StoryObj } from '@storybook/react-vite';
import { slackCard } from '../../stories/data/home';
import { SlackCard } from './SlackCard';

const meta = {
    title: 'Components/Cards/Slack Card',
    component: SlackCard,
    args: slackCard,
    decorators: [(Story) => <div style={{ maxWidth: '32rem' }}>{Story()}</div>],
} satisfies Meta<typeof SlackCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };
