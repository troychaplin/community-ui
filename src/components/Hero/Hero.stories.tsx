import type { Meta, StoryObj } from '@storybook/react-vite';
import { NetworkMap } from '../NetworkMap';
import { SearchBar } from '../SearchBar';
import { SiteHeader } from '../SiteHeader';
import { canadaNetwork, hero, siteHeader } from '../../stories/data/home';
import { Hero } from './Hero';

const meta = {
    title: 'Components/Sections/Hero',
    component: Hero,
    parameters: { layout: 'fullscreen' },
    args: {
        ...hero,
        header: <SiteHeader {...siteHeader} />,
        search: <SearchBar value="" onChange={() => {}} onSubmit={() => {}} onNearMe={() => {}} />,
        media: <NetworkMap {...canadaNetwork} />,
    },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {};

export const WithoutMap: Story = { args: { media: undefined } };

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile1', isRotated: false } },
};
