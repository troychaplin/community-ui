import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ArrowLink } from '../../components/ArrowLink';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Button } from '../../components/Button';
import { ContactCard } from '../../components/ContactCard';
import { FeatureCard } from '../../components/FeatureCard';
import { Grid } from '../../components/Grid';
import { GroupHero } from '../../components/GroupHero';
import { Icon } from '../../components/Icon';
import { MobileMenu } from '../../components/MobileMenu';
import { NearbyGroups } from '../../components/NearbyGroups';
import { NextMeetupCard } from '../../components/NextMeetupCard';
import { OrganizerList } from '../../components/OrganizerList';
import { PastMeetupList } from '../../components/PastMeetupList';
import { Section } from '../../components/Section';
import { SectionHeading } from '../../components/SectionHeading';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteHeader } from '../../components/SiteHeader';
import { mobileMenu, siteFooter, siteHeader } from '../data/home';
import {
    breadcrumbs,
    contact,
    expectations,
    expectationsIntro,
    groupActions,
    groupHero,
    nearbyGroups,
    nextMeetup,
    organizers,
    pastMeetups,
    resources,
} from '../data/group';
import './group-page.css';

// Shares the home template's title, so both pages list together under Overview/Templates/Pages
const meta: Meta = {
    title: 'Overview/Templates/Pages',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// A group page assembled from the library. On phones the next meetup moves out of the hero into
// its own section, the organizers follow "What to expect", and past meetups and nearby groups are
// left out, as in the mobile design.
const GroupPage = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <GroupHero
                {...groupHero}
                header={
                    <SiteHeader
                        {...siteHeader}
                        menuId="site-menu"
                        menuOpen={menuOpen}
                        onMenuToggle={() => setMenuOpen(true)}
                    />
                }
                breadcrumbs={<Breadcrumbs items={breadcrumbs} />}
                actions={
                    <>
                        <Button href={groupActions.join.href} iconEnd={<Icon name="arrow-up-right" size={16} />}>
                            {groupActions.join.label}
                        </Button>
                        <Button href={groupActions.slack.href} variant="outline">
                            {groupActions.slack.label}
                        </Button>
                    </>
                }
                aside={<NextMeetupCard {...nextMeetup} elevated />}
            />
            <MobileMenu {...mobileMenu} id="site-menu" open={menuOpen} onClose={() => setMenuOpen(false)} />

            <Section spacing="none" className="group-page__next" aria-label="Next meetup">
                <NextMeetupCard {...nextMeetup} />
            </Section>

            <Section>
                <div className="group-page__body">
                    <div className="group-page__main">
                        <section className="group-page__stack" aria-labelledby="expect-title">
                            <SectionHeading titleId="expect-title" title="What to expect" description={expectationsIntro} />
                            <Grid columns={3} gap="medium" as="ul">
                                {expectations.map((item) => (
                                    <li key={item.title}>
                                        <FeatureCard {...item} />
                                    </li>
                                ))}
                            </Grid>
                        </section>
                        <section className="group-page__stack group-page__desktop-only" aria-labelledby="past-title">
                            <SectionHeading
                                titleId="past-title"
                                title="Past meetups"
                                action={<ArrowLink href="/groups/ottawa/events">See all 148</ArrowLink>}
                            />
                            <PastMeetupList items={pastMeetups} />
                        </section>
                    </div>
                    <aside className="group-page__aside" aria-label="Organizers">
                        <ContactCard {...contact} />
                        <OrganizerList {...organizers} />
                    </aside>
                </div>
            </Section>

            <Section tone="tint" aria-labelledby="resources-title">
                <div className="group-page__stack">
                    <SectionHeading titleId="resources-title" eyebrow="Station info" title="Links and resources" />
                    <Grid columns={4} as="ul">
                        {resources.map((item) => (
                            <li key={item.title}>
                                <FeatureCard {...item} />
                            </li>
                        ))}
                    </Grid>
                </div>
            </Section>

            <Section className="group-page__desktop-only" aria-labelledby="nearby-title">
                <div className="group-page__stack">
                    <SectionHeading
                        titleId="nearby-title"
                        eyebrow="Connecting stations"
                        title="Groups near Ottawa"
                        action={<ArrowLink href="/groups?view=map">Open network map</ArrowLink>}
                    />
                    <NearbyGroups items={nearbyGroups} />
                </div>
            </Section>

            <SiteFooter {...siteFooter} />
        </>
    );
};

export const Group: Story = { render: () => <GroupPage /> };

export const GroupMobile: Story = {
    name: 'Group (mobile)',
    globals: { viewport: { value: 'mobile1', isRotated: false } },
    render: () => <GroupPage />,
};
