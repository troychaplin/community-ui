// Sample content for the stories, taken from the designs. An app passes its own data.
import type { AddGroupFormProps } from '../../components/AddGroupForm';
import type { CalloutCardProps } from '../../components/CalloutCard';
import type { EventCardProps } from '../../components/EventCard';
import type { FaqItem } from '../../components/FaqList';
import type { GroupCardProps } from '../../components/GroupCard';
import type { HeroProps } from '../../components/Hero';
import type { MobileMenuProps } from '../../components/MobileMenu';
import type { NetworkMapProps } from '../../components/NetworkMap';
import type { PostCardProps } from '../../components/PostCard';
import type { RegionOption } from '../../components/RegionFilter';
import type { RouteStep } from '../../components/RouteSteps';
import type { NavLink, SiteHeaderProps } from '../../components/SiteHeader';
import type { SiteFooterProps } from '../../components/SiteFooter';
import type { SlackCardProps } from '../../components/SlackCard';

export const navLinks: NavLink[] = [
    { label: 'Meetups', href: '/groups' },
    { label: 'Events', href: '/events' },
    { label: 'Start a group', href: '/start-a-group' },
    { label: 'Updates', href: '/updates' },
    { label: 'FAQ', href: '/faq' },
];

const slack = { label: 'Join Slack', href: '/slack' };

export const siteHeader: SiteHeaderProps = {
    links: navLinks,
    cta: slack,
};

export const mobileMenu: Omit<MobileMenuProps, 'open' | 'onClose'> = {
    links: [...navLinks, { label: 'Our story', href: '/about' }],
    cta: { label: 'Join the Slack', href: '/slack' },
};

export const hero: Omit<HeroProps, 'header' | 'search' | 'media'> = {
    eyebrow: '17 groups · 10 provinces · one community',
    title: 'Find your WordPress people,',
    highlight: 'coast to coast.',
    description:
        'Free, volunteer-run meetups for developers, designers, bloggers and the WordPress-curious. Always beginner-friendly.',
    stats: [
        { value: '9,400+', label: 'Members' },
        { value: '30+', label: 'Monthly events' },
    ],
};

export const canadaNetwork: NetworkMapProps = {
    label: 'Map of WordPress meetup groups across Canada',
    width: 1440,
    height: 420,
    lines: [
        { id: 'bc', region: 'bc', path: 'M110 330 L180 260 L340 260' },
        {
            id: 'prairies',
            region: 'prairies',
            path: 'M340 260 L820 260 M420 260 L420 210 L460 170 M600 260 L600 210 L640 170',
        },
        { id: 'ontario', region: 'ontario', path: 'M820 260 L1130 260 M820 260 L910 350 L1040 350 L1130 260' },
        { id: 'quebec', region: 'quebec', path: 'M1130 260 L1250 260 M1210 260 L1210 210 L1250 170' },
        { id: 'atlantic', region: 'atlantic', path: 'M1250 260 L1370 260' },
    ],
    stations: [
        { id: 'victoria', name: 'Victoria', code: 'YYJ', x: 110, y: 330, label: 'below', href: '/groups/victoria' },
        { id: 'vancouver', name: 'Vancouver', code: 'YVR', x: 180, y: 260, label: 'above', href: '/groups/vancouver' },
        { id: 'kelowna', name: 'Kelowna', code: 'YLW', x: 290, y: 260, label: 'below', href: '/groups/kelowna' },
        { id: 'calgary', name: 'Calgary', code: 'YYC', x: 420, y: 260, label: 'below', href: '/groups/calgary' },
        { id: 'edmonton', name: 'Edmonton', code: 'YEG', x: 460, y: 170, label: 'above', href: '/groups/edmonton' },
        { id: 'regina', name: 'Regina', code: 'YQR', x: 600, y: 260, label: 'below', href: '/groups/regina' },
        { id: 'saskatoon', name: 'Saskatoon', code: 'YXE', x: 640, y: 170, label: 'above', href: '/groups/saskatoon' },
        { id: 'winnipeg', name: 'Winnipeg', code: 'YWG', x: 760, y: 260, label: 'below', href: '/groups/winnipeg' },
        { id: 'sudbury', name: 'Sudbury', code: 'YSB', x: 960, y: 260, label: 'above', href: '/groups/sudbury' },
        { id: 'london', name: 'London', code: 'YXU', x: 910, y: 350, label: 'below', href: '/groups/london' },
        { id: 'waterloo', name: 'Waterloo', code: 'YKF', x: 975, y: 350, label: 'above', href: '/groups/waterloo' },
        { id: 'toronto', name: 'Toronto', code: 'YYZ', x: 1040, y: 350, label: 'below', href: '/groups/toronto' },
        {
            id: 'ottawa',
            name: 'Ottawa',
            code: 'YOW',
            x: 1130,
            y: 260,
            label: 'above',
            featured: true,
            href: '/groups/ottawa',
        },
        { id: 'montreal', name: 'Montréal', code: 'YUL', x: 1210, y: 260, label: 'below', href: '/groups/montreal' },
        { id: 'quebec', name: 'Québec', code: 'YQB', x: 1250, y: 170, label: 'above', href: '/groups/quebec' },
        { id: 'moncton', name: 'Moncton', code: 'YQM', x: 1290, y: 260, label: 'above', href: '/groups/moncton' },
        { id: 'halifax', name: 'Halifax', code: 'YHZ', x: 1370, y: 260, label: 'below', href: '/groups/halifax' },
    ],
};

// Optional NetworkMap extras the home page leaves out, kept for the NetworkMap stories
export const networkCallout: NonNullable<NetworkMapProps['callout']> = {
    x: 150,
    y: 40,
    eyebrow: 'Next stop · Fri Jan 8',
    title: 'Headless WordPress with Next.js',
    meta: 'WordPress Vancouver · 46 going',
    href: '/events/headless-wordpress-nextjs',
};

export const networkLegend: NonNullable<NetworkMapProps['legend']> = [
    { region: 'bc', label: 'British Columbia' },
    { region: 'prairies', label: 'Prairies' },
    { region: 'ontario', label: 'Ontario' },
    { region: 'quebec', label: 'Québec' },
    { region: 'atlantic', label: 'Atlantic' },
];

export const events: EventCardProps[] = [
    {
        href: '/events/headless-wordpress-nextjs',
        title: 'Headless WordPress with Next.js',
        date: '2027-01-08',
        timeLabel: 'Fri · 6:30 p.m.',
        group: { code: 'YVR', name: 'Vancouver', region: 'bc' },
        attendees: [{ name: 'Aiko Kato' }, { name: 'Jordan Singh' }, { name: 'Maya Patel' }],
        attendeeTotal: 46,
        goingLabel: '46 going',
    },
    {
        href: '/events/block-bindings',
        title: 'Block Bindings in WordPress 7.0',
        date: '2027-01-13',
        timeLabel: 'Wed · 6:00 p.m.',
        group: { code: 'YYZ', name: 'Toronto', region: 'ontario' },
        attendees: [{ name: 'Lena Tran' }, { name: 'Raj Nair' }, { name: 'Dana Cole' }],
        attendeeTotal: 112,
        goingLabel: '112 going',
    },
    {
        href: '/events/block-themes-clinic',
        title: 'Site Editing & Block Themes Clinic',
        date: '2027-01-14',
        timeLabel: 'Thu · 6:30 p.m.',
        group: { code: 'YOW', name: 'Ottawa', region: 'ontario' },
        attendees: [{ name: 'Elena Rostova' }, { name: 'Marcus Chen' }, { name: 'Amira Said' }],
        attendeeTotal: 38,
        goingLabel: '38 going',
    },
    {
        href: '/events/interactivity-api-intro',
        title: 'Getting Started with the Interactivity API',
        date: '2027-01-20',
        timeLabel: 'Wed · 6:30 p.m.',
        group: { code: 'YHZ', name: 'Halifax', region: 'atlantic' },
        attendees: [{ name: 'Nadia Hassan' }, { name: 'Owen Murphy' }, { name: 'Priya Das' }],
        attendeeTotal: 29,
        goingLabel: '29 going',
    },
];

const groupStats = (members: string, cadence: string, format: string) => [
    { value: members, label: 'Members' },
    { value: cadence, label: 'Cadence' },
    { value: format, label: 'Format' },
];

export const groups: GroupCardProps[] = [
    {
        href: '/groups/toronto',
        code: 'YYZ',
        name: 'WordPress Toronto',
        region: 'ontario',
        regionLabel: 'Ontario',
        description:
            "Canada's largest meetup. Monthly talks downtown, plus a hands-on beginner track at the Toronto Reference Library.",
        stats: groupStats('2,140', 'Monthly', 'Hybrid'),
        organizers: [{ name: 'Lena Tran' }, { name: 'Raj Nair' }],
        organizerTotal: 6,
    },
    {
        href: '/groups/vancouver',
        code: 'YVR',
        name: 'WordPress Vancouver',
        region: 'bc',
        regionLabel: 'British Columbia',
        description: 'Developer-heavy crowd with talks on headless, performance and agency life, then pints in Gastown.',
        stats: groupStats('1,320', 'Monthly', 'In person'),
        organizers: [{ name: 'Aiko Kato' }, { name: 'Jordan Singh' }],
        organizerTotal: 5,
    },
    {
        href: '/groups/montreal',
        code: 'YUL',
        name: 'WordPress Montréal',
        region: 'quebec',
        regionLabel: 'Québec',
        description: 'Monthly talks, coworking Saturdays and the crew behind WordCamp Montréal.',
        stats: groupStats('1,080', 'Monthly', 'Hybrid'),
        organizers: [{ name: 'Simone Lavoie' }, { name: 'Gabriel Bouchard' }],
        organizerTotal: 7,
    },
    {
        href: '/groups/calgary',
        code: 'YYC',
        name: 'WordPress Calgary',
        region: 'prairies',
        regionLabel: 'Alberta',
        description: 'Friendly, practical sessions for freelancers and small business owners, with a monthly help desk hour.',
        stats: groupStats('640', 'Monthly', 'In person'),
        organizers: [{ name: 'Ben Holt' }, { name: 'Kara Wells' }],
    },
    {
        href: '/groups/halifax',
        code: 'YHZ',
        name: 'WordPress Halifax',
        region: 'atlantic',
        regionLabel: 'Nova Scotia',
        description: 'A tight-knit East Coast group mixing nonprofit site builders, students and agency devs.',
        stats: groupStats('310', 'Bi-monthly', 'Hybrid'),
        organizers: [{ name: 'Callum MacNeil' }, { name: 'Olivia Park' }],
    },
    {
        href: '/groups/ottawa',
        code: 'YOW',
        name: 'WordPress Ottawa',
        region: 'ontario',
        regionLabel: 'Ontario',
        description: 'Workshops, presentation nights and online meetups since 2011, in the capital and on Zoom.',
        stats: groupStats('320+', 'Monthly', 'Hybrid'),
        organizers: [{ name: 'Elena Rostova' }, { name: 'Marcus Chen' }],
        organizerTotal: 4,
    },
];

export const regionOptions: RegionOption[] = [
    { value: 'all', label: 'All of Canada' },
    { value: 'bc', label: 'British Columbia', region: 'bc' },
    { value: 'prairies', label: 'Prairies', region: 'prairies' },
    { value: 'ontario', label: 'Ontario', region: 'ontario' },
    { value: 'quebec', label: 'Québec', region: 'quebec' },
    { value: 'atlantic', label: 'Atlantic', region: 'atlantic' },
    { value: 'north', label: 'The North', region: 'north' },
];

export const routeSteps: RouteStep[] = [
    {
        title: 'Find a meetup',
        description: 'Browse groups near you and RSVP to the next event. Bring a laptop, or just curiosity.',
        link: { label: 'Browse groups', href: '/groups' },
        region: 'bc',
    },
    {
        title: 'Join the Slack',
        description: "Ask questions, share wins and meet people in your city's channel between events.",
        link: { label: 'Get an invite', href: '/slack' },
        region: 'prairies',
    },
    {
        title: 'Give a talk',
        description: "Five-minute lightning talks are the friendliest way to share what you've learned.",
        link: { label: 'Propose a talk', href: '/speak' },
        region: 'ontario',
    },
    {
        title: 'Attend a WordCamp',
        description: 'Canadian WordCamps bring the whole community together for a weekend each year.',
        link: { label: 'See WordCamps', href: '/wordcamps' },
        region: 'quebec',
    },
];

export const slackCard: SlackCardProps = {
    eyebrow: 'Between meetups',
    title: 'Join 2,900 people on the WP Community Slack',
    description: 'City channels, job posts, help threads and the occasional cat photo.',
    channel: '# yow-ottawa',
    messages: [
        { author: 'Elena Rostova', time: '10:42', text: "Slides from last night's block themes clinic are up 🎉", region: 'ontario' },
        { author: 'Marcus Chen', time: '10:47', text: 'Anyone up for coffee hours at the library Saturday?', region: 'bc' },
    ],
    cta: { label: 'Get your invite', href: '/slack' },
};

export const provinces = [
    { value: 'ab', label: 'Alberta' },
    { value: 'bc', label: 'British Columbia' },
    { value: 'mb', label: 'Manitoba' },
    { value: 'nb', label: 'New Brunswick' },
    { value: 'nl', label: 'Newfoundland and Labrador' },
    { value: 'ns', label: 'Nova Scotia' },
    { value: 'nt', label: 'Northwest Territories' },
    { value: 'nu', label: 'Nunavut' },
    { value: 'on', label: 'Ontario' },
    { value: 'pe', label: 'Prince Edward Island' },
    { value: 'qc', label: 'Québec' },
    { value: 'sk', label: 'Saskatchewan' },
    { value: 'yt', label: 'Yukon' },
];

export const addGroupForm: Pick<AddGroupFormProps, 'eyebrow' | 'title' | 'description' | 'note' | 'submitLabel'> = {
    eyebrow: 'Add a station',
    title: 'Run a meetup? Put it on the map.',
    description:
        "Tell us about your group and we'll add it to the map and the directory, so people nearby can find you.",
    note: 'Expect a reply within a week.',
    submitLabel: 'Add my group',
};

export const startGroupCallout: CalloutCardProps = {
    title: 'No group in your city yet?',
    description: 'Start one. A short guide covers finding a venue, lining up speakers and running your first event.',
    cta: { label: 'Start a group', href: '/start-a-group' },
};

export const posts: PostCardProps[] = [
    {
        href: '/updates/toronto-fse-workshop',
        tag: 'Recap',
        tagRegion: 'ontario',
        date: '2026-12-12',
        title: "Toronto's Full Site Editing workshop drew 140 people",
        excerpt: 'Slides, recordings and starter theme files are now in the shared library.',
        linkLabel: 'Read recap',
    },
    {
        href: '/updates/wordcamp-canada-organizers',
        tag: 'WordCamp',
        tagRegion: 'prairies',
        date: '2026-12-04',
        title: 'WordCamp Canada 2027 is calling for organizers',
        excerpt: "The national WordCamp needs volunteers for every role, no experience required. Here's how to get involved.",
        linkLabel: 'How to get involved',
    },
    {
        href: '/updates/welcome-guide',
        tag: 'Resource',
        tagRegion: 'quebec',
        date: '2026-11-18',
        title: 'A welcome guide for first-time attendees',
        excerpt: 'What to expect, what to bring and how to find your feet at your first meetup.',
        linkLabel: 'Download guide',
    },
];

export const faqs: FaqItem[] = [
    {
        question: 'Do I need to be a developer to attend?',
        answer: 'Not at all. Meetups welcome bloggers, designers, marketers, store owners and total beginners. Many groups run a dedicated beginner track.',
    },
    {
        question: 'Are meetups free to attend?',
        answer: 'Yes. Every meetup is free and run by volunteers. Some venues ask you to register so they know how many people to expect.',
    },
    {
        question: 'How do I get my group listed?',
        answer: "Send its name and a link to its Meetup page or website through the Put it on the map form. Expect a reply within a week.",
    },
    {
        question: 'How do I give a talk at my local group?',
        answer: "Message your group's organizers on Slack or use the Propose a talk form. Lightning talks of five minutes are a great start.",
    },
    {
        question: 'What does it take to start a new group?',
        answer: 'A few interested people and a place to meet. The Start a group guide walks you through the rest.',
    },
];

export const siteFooter: SiteFooterProps = {
    description: 'An independent home for WordPress meetup groups across Canada.',
    cta: { label: 'Join the Slack', href: '/slack' },
    columns: [
        {
            title: 'Meetups',
            links: [
                { label: 'Find a group', href: '/groups' },
                { label: 'Upcoming events', href: '/events' },
                { label: 'Start a group', href: '/start-a-group' },
            ],
        },
        {
            title: 'Community',
            links: [
                { label: 'Updates', href: '/updates' },
                { label: 'Give a talk', href: '/speak' },
                { label: 'WordCamps', href: '/wordcamps' },
            ],
        },
        {
            title: 'Help',
            links: [
                { label: 'FAQ', href: '/faq' },
                { label: 'Code of conduct', href: '/code-of-conduct' },
                { label: 'Contact', href: '/contact' },
            ],
        },
    ],
    legal: '© 2026 WP Community. Built for Spacefast.',
    note: 'Independently run. Not affiliated with WordPress.org or the WordPress Foundation.',
};
