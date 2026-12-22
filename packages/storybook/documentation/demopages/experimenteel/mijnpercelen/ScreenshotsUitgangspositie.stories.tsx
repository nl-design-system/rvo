import type { Meta, StoryObj } from '@storybook/react-webpack5';
import ScreenshotsUitgangspositie from './ScreenshotsUitgangspositie';

export default {
  title: "Pagina's/Experimenteel/Mijn Percelen/Screenshots Uitgangspositie",
  component: ScreenshotsUitgangspositie,
  parameters: {
    docs: {
      description: {
        component: 'Screenshots van Mijn Percelen zoals de applicatie er eerst uitzag.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof ScreenshotsUitgangspositie>;
type Story = StoryObj<typeof ScreenshotsUitgangspositie>;

export const Default: Story = { name: 'Screenshots Uitgangspositie' };
