import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { Section } from '../Section';
import { expectations, resources } from '../../stories/data/group';
import { FeatureCard } from './FeatureCard';

const meta = {
    title: 'Components/Cards/Feature Card',
    component: FeatureCard,
    args: expectations[0],
    decorators: [(Story) => <div style={{ maxWidth: '18rem' }}>{Story()}</div>],
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tint: Story = {};

export const OutlineWithLink: Story = { args: resources[0] };

export const WhatToExpect: Story = {
    decorators: [(Story) => <div style={{ maxWidth: '46rem' }}>{Story()}</div>],
    render: () => (
        <Grid columns={3} gap="medium" as="ul">
            {expectations.map((item) => (
                <li key={item.title}>
                    <FeatureCard {...item} />
                </li>
            ))}
        </Grid>
    ),
};

export const Resources: Story = {
    parameters: { layout: 'fullscreen' },
    decorators: [(Story) => <div style={{ maxWidth: 'none' }}>{Story()}</div>],
    render: () => (
        <Section tone="tint">
            <Grid columns={4} as="ul">
                {resources.map((item) => (
                    <li key={item.title}>
                        <FeatureCard {...item} />
                    </li>
                ))}
            </Grid>
        </Section>
    ),
};
