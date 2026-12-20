import type { Meta, StoryObj } from '@storybook/react-vite';
import { faqs } from '../../stories/data/home';
import { FaqList } from './FaqList';

const meta = {
    title: 'Components/Content/Faq List',
    component: FaqList,
    args: { items: faqs, defaultOpen: [0] },
    decorators: [(Story) => <div style={{ maxWidth: '44rem' }}>{Story()}</div>],
} satisfies Meta<typeof FaqList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllClosed: Story = { args: { defaultOpen: [] } };
