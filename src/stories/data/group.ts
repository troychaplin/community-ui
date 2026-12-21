// Sample content for the WordPress Ottawa group page, taken from the designs. An app passes its
// own data.
import type { BreadcrumbItem } from '../../components/Breadcrumbs';
import type { ContactCardProps } from '../../components/ContactCard';
import type { FeatureCardProps } from '../../components/FeatureCard';
import type { GroupHeroProps } from '../../components/GroupHero';
import type { NearbyGroup } from '../../components/NearbyGroups';
import type { NextMeetupCardProps } from '../../components/NextMeetupCard';
import type { OrganizerListProps } from '../../components/OrganizerList';
import type { PastMeetup } from '../../components/PastMeetupList';

export const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Meetups', href: '/groups' },
    { label: 'Ontario', href: '/groups?region=ontario' },
    { label: 'Ottawa' },
];

export const groupHero: Pick<GroupHeroProps, 'code' | 'title' | 'region' | 'badges' | 'description' | 'stats'> = {
    code: 'YOW',
    title: 'WordPress Ottawa',
    region: 'ontario',
    badges: [
        { label: 'Ontario line', tone: 'region' },
        { label: 'Active group', tone: 'positive' },
    ],
    description:
        'Connecting Ottawa developers, designers, site owners and beginners since 2011. Monthly workshops, presentation evenings and online meetups to learn, troubleshoot and build better web experiences together.',
    stats: [
        { value: '320+', label: 'Local members' },
        { value: 'Monthly', label: 'Meeting cadence' },
        { value: 'Hybrid', label: 'In person & online' },
        { value: '148', label: 'Events hosted' },
        { value: '2011', label: 'Established' },
    ],
};

export const groupActions = {
    join: { label: 'Join on Meetup.com', href: 'https://www.meetup.com/wordpress-ottawa/' },
    slack: { label: '#wpcanada on Slack', href: '/slack/wpcanada' },
};

export const nextMeetup: NextMeetupCardProps = {
    countdown: 'in 25 days',
    date: '2027-01-14',
    title: 'Site Editing & Block Themes Clinic',
    href: '/events/yow-site-editing-clinic',
    details: [
        { icon: 'clock', label: 'Wednesday · 6:30–8:30 p.m. EST' },
        { icon: 'map-pin', label: 'Ottawa Public Library, Main Branch' },
        { icon: 'video', label: 'Also streaming on Zoom' },
    ],
    attendees: [
        { name: 'Elena Rostova', region: 'ontario' },
        { name: 'Marcus Chen', region: 'bc' },
        { name: 'Amira Said', region: 'prairies' },
    ],
    attendeeTotal: 38,
    goingLabel: '38 going · 12 online',
    rsvp: { label: 'RSVP on Meetup.com', href: 'https://www.meetup.com/wordpress-ottawa/events/' },
    calendar: { label: 'Add to calendar', href: '/events/yow-site-editing-clinic.ics' },
};

export const expectationsIntro =
    "Every month alternates between a hands-on workshop and a presentation night, with online meetups in between for anyone who can't make it in person. Newcomers are paired with a volunteer on their first visit, and every session ends with open Q&A, so bring the problem you've been stuck on.";

export const expectations: FeatureCardProps[] = [
    {
        icon: 'wrench',
        title: 'Workshops',
        description: 'Laptops open. Build a block theme, tune performance or fix a plugin together.',
    },
    {
        icon: 'presentation',
        title: 'Presentation nights',
        description: 'Two talks from locals, plus five-minute lightning slots for anyone.',
    },
    {
        icon: 'video',
        title: 'Online meetups',
        description: 'Join from anywhere on Zoom, with chat Q&A and a recording afterwards.',
    },
];

export const pastMeetups: PastMeetup[] = [
    {
        date: '2026-12-10',
        title: 'Holiday lightning talks & social',
        href: '/events/yow-holiday-lightning-talks',
        attendance: '52 attended',
        resource: { type: 'recording', label: 'Recording', href: '/recordings/yow-2026-12' },
    },
    {
        date: '2026-11-12',
        title: 'Accessible forms with Gravity Forms',
        href: '/events/yow-accessible-forms',
        attendance: '41 attended',
        resource: { type: 'slides', label: 'Slides', href: '/slides/yow-2026-11' },
    },
    {
        date: '2026-10-15',
        title: 'Intro to the Interactivity API',
        href: '/events/yow-interactivity-api',
        attendance: '47 attended',
        resource: { type: 'recording', label: 'Recording', href: '/recordings/yow-2026-10' },
    },
    {
        date: '2026-09-17',
        title: 'WordPress for nonprofits panel',
        href: '/events/yow-nonprofits-panel',
        attendance: '36 attended',
        resource: { type: 'slides', label: 'Slides', href: '/slides/yow-2026-09' },
    },
];

export const contact: ContactCardProps = {
    name: 'Elena Rostova',
    region: 'ontario',
    role: 'Lead Organizer & Liaison',
    handle: '@elena on Slack',
    bio: 'Co-leading Ottawa meetups since 2018. Focused on accessibility, custom block development and making every newcomer feel welcome.',
    actions: [
        { label: 'Contact Elena', href: '/groups/ottawa/contact' },
        { label: 'Message on Slack', href: '/slack/elena' },
    ],
};

export const organizers: OrganizerListProps = {
    people: [
        { name: 'Marcus Chen', role: 'Speaker Curator', handle: '@marcus_c', region: 'bc' },
        { name: 'Amira Said', role: 'Workshop Lead', handle: '@amira_dev', region: 'prairies' },
        { name: 'Jean-Luc Tremblay', role: 'Welcome Ambassador', handle: '@jltremblay', region: 'quebec' },
    ],
    action: { label: 'Volunteer with us', href: '/groups/ottawa/volunteer' },
};

export const resources: FeatureCardProps[] = [
    {
        icon: 'calendar-days',
        title: 'Meetup.com page',
        description: 'Official RSVP portal, upcoming dates and community discussion.',
        link: { label: 'Visit group page', href: 'https://www.meetup.com/wordpress-ottawa/', external: true },
        tone: 'outline',
    },
    {
        icon: 'hash',
        title: '#wpcanada channel',
        description: 'Chat with WordPress folks across Canada: help, job postings and event news.',
        link: { label: 'Join channel', href: '/slack/wpcanada' },
        tone: 'outline',
    },
    {
        icon: 'code',
        title: 'Slides & repo',
        description: 'Presentation decks, code samples and starter files from past sessions.',
        link: { label: 'Browse repository', href: 'https://github.com/wordpress-ottawa', external: true },
        tone: 'outline',
    },
    {
        icon: 'accessibility',
        title: 'Venue & arrival guide',
        description: 'Transit, step-free access, parking and building entry details.',
        link: { label: 'Read the guide', href: '/groups/ottawa/venue' },
        tone: 'outline',
    },
];

export const nearbyGroups: NearbyGroup[] = [
    { code: 'YYZ', name: 'WordPress Toronto', region: 'ontario', href: '/groups/toronto', meta: '450 km · Next Jan 13' },
    { code: 'YGK', name: 'WordPress Kingston', region: 'ontario', href: '/groups/kingston', meta: '195 km · Next Jan 22' },
    { code: 'YOW', name: 'WordPress Ottawa', region: 'ontario', current: true },
    { code: 'YUL', name: 'WordPress Montréal', region: 'quebec', href: '/groups/montreal', meta: '200 km · Next Jan 20' },
    { code: 'YQB', name: 'WordPress Québec', region: 'quebec', href: '/groups/quebec', meta: '450 km · Next Feb 3' },
];
