import { Link } from '@nl-rvo/component-library-react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import iconNames from '../../reusableData/iconNames.tsx';

export default {
  title: 'Componenten/Link',
  component: Link,
  args: {
    active: false,
    callToAction: false,
    children: 'Dit is een link',
    color: 'hemelblauw',
    focus: false,
    fullContainerLink: false,
    hover: false,
    href: '#',
    icon: 'home',
    iconAriaLabel: '',
    iconSize: 'md',
    noUnderline: false,
    weight: 'bold',
  },
  argTypes: {
    content: {
      control: 'text',
    },
    href: {
      control: 'text',
    },
    callToAction: {
      control: 'boolean',
    },
    outline: {
      control: 'boolean',
    },
    color: {
      control: { type: 'select' },
      options: ['hemelblauw', 'donkerblauw', 'lintblauw', 'wit', 'zwart', 'grijs-700'],
    },
    weight: {
      control: { type: 'select' },
      options: ['normal', 'bold'],
    },
    iconPlacement: {
      options: ['no', 'left', 'right'],
      control: { type: 'radio' },
    },
    icon: {
      control: { type: 'select' },
      options: iconNames.iconNames,
    },
    iconSize: {
      options: ['sm', 'md'],
      control: { type: 'radio' },
    },
    iconColor: {
      options: ['', 'hemelblauw', 'donkerblauw', 'wit', 'zwart', 'grijs-700', 'lintblauw'],
      control: { type: 'radio' },
    },
    iconAriaLabel: { control: 'text' },
    hover: {
      control: 'boolean',
    },
    active: {
      control: 'boolean',
    },
    focus: {
      control: 'boolean',
    },
    noUnderline: {
      control: 'boolean',
    },
    fullContainerLink: {
      control: 'boolean',
    },
    children: {
      table: {
        disable: true,
      },
    },
    onClick: {
      table: {
        disable: true,
      },
    },
  },
  parameters: {
    status: {
      type: 'PRODUCTION',
    },
    docusaurus: {
      link: 'link',
    },
    design: {
      type: 'figma',
      url: 'https://embed.figma.com/design/Sj6myBL1Fvot5M1qGxzvEo/ROOS--RVO-Design-System-?node-id=282-5544&embed-host=share',
    },
  },
} satisfies Meta<typeof Link>;
type Story = StoryObj<typeof Link>;

export const Base: Story = { name: 'Basis Component' };
