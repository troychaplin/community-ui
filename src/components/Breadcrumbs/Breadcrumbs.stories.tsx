import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { breadcrumbs } from '../../stories/data/group';
import { Breadcrumbs } from './Breadcrumbs';

const meta = {
    title: 'Components/Navigation/Breadcrumbs',
    component: Breadcrumbs,
    args: { items: breadcrumbs },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnDark: Story = {
    parameters: { layout: 'fullscreen' },
    render: (args) => (
        <Section tone="inverse" spacing="medium">
            <Breadcrumbs {...args} />
        </Section>
    ),
};
