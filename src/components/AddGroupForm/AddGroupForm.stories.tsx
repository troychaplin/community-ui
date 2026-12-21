import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { addGroupForm, provinces } from '../../stories/data/home';
import { AddGroupForm } from './AddGroupForm';
import type { AddGroupFormProps, AddGroupValues } from './AddGroupForm';

const meta = {
    title: 'Components/Sections/Add Group Form',
    component: AddGroupForm,
    args: {
        ...addGroupForm,
        provinces,
        values: { groupName: '', groupUrl: '', city: '', province: 'on', name: '', email: '', message: '' },
        onChange: () => {},
        onSubmit: () => {},
    },
    decorators: [(Story) => <div style={{ maxWidth: '44rem' }}>{Story()}</div>],
} satisfies Meta<typeof AddGroupForm>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: AddGroupFormProps) => {
    const [values, setValues] = useState<AddGroupValues>(args.values);
    return (
        <AddGroupForm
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
        title: 'Vous animez un meetup? Ajoutez-le à la carte.',
        description:
            'Parlez-nous de votre groupe et nous l’ajouterons à la carte et au répertoire, pour que les gens près de chez vous le trouvent.',
        submitLabel: 'Ajouter mon groupe',
        note: 'Réponse en moins d’une semaine.',
        labels: {
            groupName: 'Nom du groupe',
            groupUrl: 'Lien Meetup ou site web',
            city: 'Ville',
            province: 'Province ou territoire',
            name: 'Votre nom',
            email: 'Courriel',
            message: 'Autre chose à nous dire?',
            groupNamePlaceholder: 'WordPress Québec',
            cityPlaceholder: 'Québec',
            messagePlaceholder: 'Fréquence des rencontres, langues, organisateurs',
        },
    },
    render: (args) => <Controlled {...args} />,
};
