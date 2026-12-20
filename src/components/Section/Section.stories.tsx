import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from './Section';

const meta = {
    title: 'Components/Layout/Section',
    component: Section,
    parameters: { layout: 'fullscreen' },
    args: {
        tone: 'default',
        spacing: 'large',
        width: 'wide',
        children: (
            <>
                <h2>Local meetup groups</h2>
                <p>Every group is run by local volunteers. Drop in once, or become a regular.</p>
            </>
        ),
    },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tint: Story = { args: { tone: 'tint' } };

export const Inverse: Story = { args: { tone: 'inverse' } };

export const Content: Story = { args: { width: 'content' } };
