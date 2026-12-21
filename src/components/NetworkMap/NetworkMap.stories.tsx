import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from '../Section';
import { canadaNetwork, networkCallout, networkLegend } from '../../stories/data/home';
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

// As on the home page: stations and lines only
export const Canada: Story = {};

// The optional callout card, with the station it points at circled
export const WithCallout: Story = { args: { callout: networkCallout, highlight: 'vancouver' } };

export const WithLegend: Story = { args: { legend: networkLegend } };
