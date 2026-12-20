import type { Meta, StoryObj } from '@storybook/react-vite';
import { routeSteps } from '../../stories/data/home';
import { RouteSteps } from './RouteSteps';

const meta = {
    title: 'Components/Sections/Route Steps',
    component: RouteSteps,
    args: { steps: routeSteps },
} satisfies Meta<typeof RouteSteps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };

export const ThreeSteps: Story = { args: { steps: routeSteps.slice(0, 3) } };
