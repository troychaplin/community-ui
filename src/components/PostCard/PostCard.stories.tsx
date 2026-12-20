import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { posts } from '../../stories/data/home';
import { PostCard } from './PostCard';

const meta = {
    title: 'Components/Cards/Post Card',
    component: PostCard,
    args: posts[0],
    decorators: [(Story) => <div style={{ maxWidth: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof PostCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InAGrid: Story = {
    decorators: [(Story) => <div style={{ maxWidth: 'none' }}>{Story()}</div>],
    render: () => (
        <Grid columns={3}>
            {posts.map((post) => (
                <PostCard key={post.href} {...post} />
            ))}
        </Grid>
    ),
};
