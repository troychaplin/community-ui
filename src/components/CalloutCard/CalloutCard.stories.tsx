import type { Meta, StoryObj } from '@storybook/react-vite';
import { startGroupCallout } from '../../stories/data/home';
import { CalloutCard } from './CalloutCard';

const meta = {
    title: 'Components/Cards/Callout Card',
    component: CalloutCard,
    args: startGroupCallout,
    decorators: [(Story) => <div style={{ maxWidth: '32rem' }}>{Story()}</div>],
} satisfies Meta<typeof CalloutCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// As on the home page, under the Slack card: narrow enough that the button wraps under the text
export const Default: Story = {};

// With room, the button sits at the end of the line
export const Wide: Story = {
    decorators: [(Story) => <div style={{ maxWidth: '48rem' }}>{Story()}</div>],
};

export const WithoutDescription: Story = { args: { description: undefined } };

export const French: Story = {
    args: {
        title: 'Pas encore de groupe dans votre ville?',
        description:
            'Lancez-en un. Un court guide explique comment trouver un lieu, des conférenciers et organiser votre première rencontre.',
        cta: { label: 'Lancer un groupe', href: '/fr/lancer-un-groupe' },
    },
};
