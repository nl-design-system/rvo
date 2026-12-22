import type { Meta, StoryObj } from '@storybook/react-webpack5';
import TrainingModuleDetail from './TrainingModuleDetail';

export default {
  title: "Pagina's/Voorbeelden/Training/Training module detailpagina",
  component: TrainingModuleDetail,
  parameters: {
    docs: {
      description: {
        component: 'De inhoud van een module van de training IMVO, met uitleg, hulpmiddelen en een huiswerkopdracht.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof TrainingModuleDetail>;
type Story = StoryObj<typeof TrainingModuleDetail>;

export const Default: Story = { name: 'Training module detailpagina' };
