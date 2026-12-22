import { DataList, Table } from '@nl-rvo/component-library-react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

export default {
  title: 'Componenten/Table',
  component: Table,
  args: {
    description: 'Table description.',
    columns: [
      { label: 'Title', sortable: true, size: 'md' },
      { label: 'Text', sortable: true, sortDirection: 'ASC' },
      { label: 'Price ($)', sortable: true, type: 'numeric' },
      { label: 'Link', sortable: true },
    ],
    rows: [
      ['Title value 1', 'Text value 1', '57', '<a href="#" class="rvo-link">Link 1</a>'],
      ['Title value 2', 'Text value 2', '12.50', '<a href="#" class="rvo-link">Link 2</a>'],
      ['Title value 3', 'Text value 3', '90', '<a href="#" class="rvo-link">Link 3</a>'],
      ['Title value 4', 'Text value 4', '1.50', '<a href="#" class="rvo-link">Link 4</a>'],
    ],
  },
  argTypes: {
    description: {
      control: 'text',
    },
    columns: {
      name: 'array',
      required: true,
    },
    rows: {
      name: 'array',
      required: true,
    },
  },
  parameters: {
    status: {
      type: 'PRODUCTION',
    },
    docusaurus: {
      link: 'table',
    },
    design: {
      type: 'figma',
      url: 'https://embed.figma.com/design/Sj6myBL1Fvot5M1qGxzvEo/ROOS--RVO-Design-System-?node-id=282-7705&embed-host=share',
    },
  },
} satisfies Meta<typeof Table>;
type Story = StoryObj<typeof Table>;

export const Base: Story = {
  name: 'Basis Component',
};

export const AscendingSorting = {
  render: Table.bind({}),
  name: 'Sorteer volgorde oplopend',

  args: {
    description: 'Table with titles in ascending order.',

    rows: [
      ['Title value 1', 'Text value 1'],
      ['Title value 2', 'Text value 2'],
      ['Title value 3', 'Text value 3'],
      ['Title value 4', 'Text value 4'],
    ],

    columns: [
      {
        label: 'Title',
        sortable: true,
        sortDirection: 'ASC',
      },
      {
        label: 'Text',
      },
    ],
  },
};

export const DescendingSorting = {
  render: Table.bind({}),
  name: 'Sorteer volgorde aflopend',

  args: {
    description: 'Table with titles in descending order.',

    rows: [
      ['Title value 1', 'Text value 1'],
      ['Title value 2', 'Text value 2'],
      ['Title value 3', 'Text value 3'],
      ['Title value 4', 'Text value 4'],
    ],

    columns: [
      {
        label: 'Title',
        sortable: true,
        sortDirection: 'DESC',
      },
      {
        label: 'Text',
      },
    ],
  },
};

export const Numeric = {
  name: 'Nummerieke kolom',
  render: Table.bind({}),

  args: {
    description: 'Table with a numeric price column',

    columns: [
      {
        label: 'Title',
      },
      {
        label: 'Price',
        type: 'numeric',
      },
    ],

    rows: [
      ['Title value 1', '1.50'],
      ['Title value 2', '2.75'],
      ['Title value 3', '3.25'],
      ['Title value 4', '4.80'],
    ],
  },
};

export const ExpandableRows: Story = {
  name: 'Uitklapbare rijen',
  args: {
    description: 'Aanvragen',
    columns: [
      { label: 'Regeling', sortable: true },
      { label: 'Status', sortable: true },
      { label: 'Ingediend', sortable: true },
    ],
    rows: [
      ['Eco-regeling 2023', 'In behandeling', '14 december 2023'],
      ['ISDE 2023', 'Toegekend', '3 november 2023'],
      ['WBSO 2024', 'Concept', '20 januari 2024'],
    ],
    rowDetails: [
      <DataList key="eco">
        <DataList.Item label="Referentienummer" value="ERTKV23-04546009" />
        <DataList.Item label="Behandelaar" value="Team Eco-regeling" />
        <DataList.Item label="Verwachte beslissing" value="Uiterlijk 1 maart 2024" />
      </DataList>,
      <DataList key="isde">
        <DataList.Item label="Referentienummer" value="ISDE23-00012345" />
        <DataList.Item label="Toegekend bedrag" value="€ 2.500" />
      </DataList>,
      null,
    ],
  },
};
