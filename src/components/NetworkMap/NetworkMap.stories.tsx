import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { canadaNetwork } from '../../stories/data/home';
import { NetworkMap } from './NetworkMap';

const meta = {
    title: 'Components/Sections/Network Map',
    component: NetworkMap,
    parameters: { layout: 'fullscreen' },
    args: canadaNetwork,
    render: (args) => (
        <Section tone="inverse" spacing="medium" width="full">
            <NetworkMap {...args} />
        </Section>
    ),
} satisfies Meta<typeof NetworkMap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Canada: Story = {};

export const WithoutCallout: Story = { args: { callout: undefined, highlight: undefined } };

export const WithoutLegend: Story = { args: { legend: undefined } };
