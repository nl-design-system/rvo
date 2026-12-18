import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Project from './Project';

export default {
  title: "Pagina's/Voorbeelden/projects.rvo.nl/Project",
  component: Project,
  parameters: {
    docs: {
      description: {
        component: "De pagina van een project in de projectendatabase, met gegevens en foto's.",
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Project>;
type Story = StoryObj<typeof Project>;

export const Default: Story = { name: 'Project' };
