import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ArrowLink } from '../../components/ArrowLink';
import { Button } from '../../components/Button';
import { EventCard } from '../../components/EventCard';
import { FaqList } from '../../components/FaqList';
import { Grid } from '../../components/Grid';
import { GroupCard } from '../../components/GroupCard';
import { Hero } from '../../components/Hero';
import { Icon } from '../../components/Icon';
import { MobileMenu } from '../../components/MobileMenu';
import { NetworkMap } from '../../components/NetworkMap';
import { PostCard } from '../../components/PostCard';
import { RegionFilter } from '../../components/RegionFilter';
import { RouteSteps } from '../../components/RouteSteps';
import { SearchBar } from '../../components/SearchBar';
import { Section } from '../../components/Section';
import { SectionHeading } from '../../components/SectionHeading';
import { SegmentedControl } from '../../components/SegmentedControl';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteHeader } from '../../components/SiteHeader';
import { SlackCard } from '../../components/SlackCard';
import { StartGroupForm } from '../../components/StartGroupForm';
import type { StartGroupValues } from '../../components/StartGroupForm';
import {
    canadaNetwork,
    events,
    faqs,
    groups,
    hero,
    mobileMenu,
    posts,
    provinces,
    regionOptions,
    routeSteps,
    siteFooter,
    siteHeader,
    slackCard,
    startGroupForm,
} from '../data/home';
import './pages.css';

const meta: Meta = {
    title: 'Overview/Templates/Pages',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// The home page assembled from the library. On phones the upcoming meetups, updates and FAQ
// sections are left out, as in the mobile design; they live on their own pages.
const HomePage = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [region, setRegion] = useState('all');
    const [view, setView] = useState('grid');
    const [proposal, setProposal] = useState<StartGroupValues>({
        name: '',
        email: '',
        city: '',
        province: 'on',
        message: '',
    });

    const shownGroups = groups.filter((group) => region === 'all' || group.region === region);

    return (
        <>
            <Hero
                {...hero}
                header={
                    <SiteHeader
                        {...siteHeader}
                        menuId="site-menu"
                        menuOpen={menuOpen}
                        onMenuToggle={() => setMenuOpen(true)}
                    />
                }
                search={<SearchBar value={query} onChange={setQuery} onSubmit={() => {}} onNearMe={() => {}} />}
                media={<NetworkMap {...canadaNetwork} />}
            />
            <MobileMenu {...mobileMenu} id="site-menu" open={menuOpen} onClose={() => setMenuOpen(false)} />

            <Section className="home-page__desktop-only" aria-labelledby="upcoming-title">
                <div className="home-page__stack">
                    <SectionHeading
                        titleId="upcoming-title"
                        eyebrow="Departures"
                        title="Upcoming meetups"
                        action={<ArrowLink href="/events">All events</ArrowLink>}
                    />
                    <Grid columns={4} gap="medium" as="ul">
                        {events.map((event) => (
                            <li key={event.href}>
                                <EventCard {...event} />
                            </li>
                        ))}
                    </Grid>
                </div>
            </Section>

            <Section tone="tint" aria-labelledby="groups-title">
                <div className="home-page__stack">
                    <SectionHeading
                        titleId="groups-title"
                        eyebrow="17 groups"
                        title="Local meetup groups"
                        description="Every group is run by local volunteers. Drop in once, or become a regular — there's always a seat."
                        action={
                            <SegmentedControl
                                className="home-page__desktop-only"
                                label="View"
                                value={view}
                                onChange={setView}
                                options={[
                                    { value: 'grid', label: 'Grid', icon: 'layout-grid' },
                                    { value: 'map', label: 'Map', icon: 'map' },
                                ]}
                            />
                        }
                    />
                    <RegionFilter options={regionOptions} value={region} onChange={setRegion} />
                    <Grid columns={3} as="ul" className="home-page__desktop-only">
                        {shownGroups.map((group) => (
                            <li key={group.href}>
                                <GroupCard {...group} />
                            </li>
                        ))}
                    </Grid>
                    <Grid columns={2} gap="small" as="ul" className="home-page__mobile-only">
                        {shownGroups.slice(0, 4).map((group) => (
                            <li key={group.href}>
                                <GroupCard {...group} variant="compact" />
                            </li>
                        ))}
                    </Grid>
                    <div className="home-page__center">
                        <Button href="/groups" variant="outline" iconEnd={<Icon name="arrow-right" size={16} />}>
                            View all 17 groups
                        </Button>
                    </div>
                </div>
            </Section>

            <Section aria-labelledby="route-title">
                <div className="home-page__stack home-page__stack--loose">
                    <SectionHeading
                        titleId="route-title"
                        eyebrow="Your route in"
                        title="New here? Four stops to feeling at home."
                        description="No experience needed. Most people start by showing up once — the rest tends to follow."
                    />
                    <RouteSteps steps={routeSteps} />
                </div>
            </Section>

            <Section spacing="none" className="home-page__involved">
                <div className="home-page__split">
                    <SlackCard {...slackCard} />
                    <StartGroupForm
                        {...startGroupForm}
                        provinces={provinces}
                        values={proposal}
                        onChange={(field, value) => setProposal((current) => ({ ...current, [field]: value }))}
                        onSubmit={() => {}}
                    />
                </div>
            </Section>

            <Section tone="tint" className="home-page__desktop-only" aria-labelledby="updates-title">
                <div className="home-page__stack">
                    <SectionHeading
                        titleId="updates-title"
                        eyebrow="Notices"
                        title="Community updates"
                        action={<ArrowLink href="/updates">All updates</ArrowLink>}
                    />
                    <Grid columns={3} as="ul">
                        {posts.map((post) => (
                            <li key={post.href}>
                                <PostCard {...post} />
                            </li>
                        ))}
                    </Grid>
                </div>
            </Section>

            <Section className="home-page__desktop-only" aria-labelledby="faq-title">
                <div className="home-page__faq">
                    <SectionHeading
                        titleId="faq-title"
                        eyebrow="Information desk"
                        title="Common questions"
                        description="Can't find what you need? Ask in #help on Slack and someone will point the way."
                    />
                    <FaqList items={faqs} defaultOpen={[0]} />
                </div>
            </Section>

            <SiteFooter {...siteFooter} />
        </>
    );
};

export const Home: Story = { render: () => <HomePage /> };

export const HomeMobile: Story = {
    name: 'Home (mobile)',
    globals: { viewport: { value: 'mobile1', isRotated: false } },
    render: () => <HomePage />,
};
