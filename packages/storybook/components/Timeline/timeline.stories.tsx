import { Paragraph, Tag, Timeline } from '@nl-rvo/component-library-react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

export default {
  title: 'Componenten/Timeline',
  component: Timeline,
  subcomponents: { 'Timeline.Step': Timeline.Step },
  argTypes: {
    isStartUncertain: {
      control: 'boolean',
    },
    isEndUncertain: {
      control: 'boolean',
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
  parameters: {
    status: {
      type: 'BETA',
    },
    docusaurus: {
      link: 'timeline',
    },
    design: {
      type: 'figma',
      url: 'https://embed.figma.com/design/Sj6myBL1Fvot5M1qGxzvEo/ROOS--RVO-Design-System-?node-id=19297-160&embed-host=share',
    },
  },
} satisfies Meta<typeof Timeline>;
type Story = StoryObj<typeof Timeline>;

export const Base: Story = {
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Step
        title="Aanvraag ingediend"
        state="completed"
        dateTime="2000-01-01"
        description="Wij hebben uw aanvraag ontvangen."
      />
      <Timeline.Step
        title="Aanvraag beoordelen"
        state="active"
        dateTime="2000-01-15"
        description="Wij beoordelen uw aanvraag."
        alert={
          <Tag type="warning" iconPlacement="left">
            Actie nodig
          </Tag>
        }
        link={{ href: '#', label: 'Bekijk uw aanvraag' }}
      />
      <Timeline.Step title="Aanvullende gegevens aanleveren" description="Mogelijk vragen wij u om extra gegevens." />
      <Timeline.Step title="Uitbetaling" />
    </Timeline>
  ),
  name: 'Basis Component',
};

export const Substeps: Story = {
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Step title="Aanvraag ingediend" state="completed" />
      <Timeline.Step title="Controle" state="active" />
      <Timeline.Step title="Controle door een medewerker" substep state="completed" />
      <Timeline.Step title="Controle van uw documenten" substep state="active" />
      <Timeline.Step title="Controle door een specialist" substep />
      <Timeline.Step title="Besluit" />
    </Timeline>
  ),
  name: 'Substappen',
};

export const UncertainStartAndEnd: Story = {
  args: {
    isStartUncertain: true,
    isEndUncertain: true,
  },
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Step title="Aanvraag ingediend" state="completed" />
      <Timeline.Step title="Aanvraag beoordelen" state="active" />
      <Timeline.Step title="Besluit" />
    </Timeline>
  ),
  name: 'Onzeker begin en einde',
};

export const SingleStep: Story = {
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Step
        title="Aanvraag ingediend"
        state="completed"
        dateTime="2000-01-01"
        description="Wij hebben uw aanvraag ontvangen."
      />
    </Timeline>
  ),
  name: 'Eén stap',
};

export const LongContent: Story = {
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Step
        title="Aanvraag ingediend bij de Rijksdienst voor Ondernemend Nederland via het online formulier"
        state="completed"
        dateTime="2000-01-01T12:00"
        description="Wij hebben uw aanvraag ontvangen en controleren of alle gegevens compleet zijn."
      />
      <Timeline.Step title="Besluit over uw aanvraag volgt" state="active" />
      <Timeline.Step
        title="Controle van uw documenten"
        substep
        state="active"
        description="Een medewerker controleert de documenten die u heeft meegestuurd."
      />
      <Timeline.Step title="Uitbetaling">
        <Paragraph noSpacing>Extra inhoud van de stap, als children meegegeven.</Paragraph>
      </Timeline.Step>
    </Timeline>
  ),
  name: 'Lange teksten',
};
