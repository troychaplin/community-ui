import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { provinces, startGroupForm } from '../../stories/data/home';
import { StartGroupForm } from './StartGroupForm';
import type { StartGroupFormProps, StartGroupValues } from './StartGroupForm';

const meta = {
    title: 'Components/Sections/Start Group Form',
    component: StartGroupForm,
    args: {
        ...startGroupForm,
        provinces,
        values: { name: '', email: '', city: '', province: 'on', message: '' },
        onChange: () => {},
        onSubmit: () => {},
    },
    decorators: [(Story) => <div style={{ maxWidth: '44rem' }}>{Story()}</div>],
} satisfies Meta<typeof StartGroupForm>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: StartGroupFormProps) => {
    const [values, setValues] = useState<StartGroupValues>(args.values);
    return (
        <StartGroupForm
            {...args}
            values={values}
            onChange={(field, value) => setValues((current) => ({ ...current, [field]: value }))}
        />
    );
};

export const Default: Story = { render: (args) => <Controlled {...args} /> };

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile1', isRotated: false } },
    render: (args) => <Controlled {...args} />,
};

export const French: Story = {
    args: {
        eyebrow: 'Ajouter une station',
        title: 'Pas encore de groupe dans votre ville? Lancez-en un.',
        description: 'Nous vous aidons avec les lieux, les conférenciers, les frais et une trousse de départ.',
        submitLabel: 'Envoyer la proposition',
        note: 'Un bénévole vous répond en moins d’une semaine.',
        labels: {
            name: 'Votre nom',
            email: 'Courriel',
            city: 'Ville',
            province: 'Province ou territoire',
            message: 'Parlez-nous de votre projet',
            messagePlaceholder: 'Qui aimeriez-vous rassembler?',
        },
    },
    render: (args) => <Controlled {...args} />,
};
