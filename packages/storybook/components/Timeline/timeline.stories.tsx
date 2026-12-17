import { Paragraph, Tag, Timeline, TimelineStep } from '@nl-rvo/component-library-react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

export default {
  title: 'Componenten/Timeline',
  component: Timeline,
  subcomponents: { TimelineStep },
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
      <TimelineStep
        title="Aanvraag ingediend"
        state="completed"
        date="1 januari 2000"
        dateTime="2000-01-01"
        description="Wij hebben uw aanvraag ontvangen."
      />
      <TimelineStep
        title="Aanvraag beoordelen"
        state="active"
        date="15 januari 2000"
        dateTime="2000-01-15"
        description="Wij beoordelen uw aanvraag."
        alert={
          <Tag type="warning" iconPlacement="left">
            Actie nodig
          </Tag>
        }
        link={{ href: '#', label: 'Bekijk uw aanvraag' }}
      />
      <TimelineStep title="Aanvullende gegevens aanleveren" description="Mogelijk vragen wij u om extra gegevens." />
      <TimelineStep title="Uitbetaling" />
    </Timeline>
  ),
  name: 'Basis Component',
};

export const Substeps: Story = {
  render: (args) => (
    <Timeline {...args}>
      <TimelineStep title="Aanvraag ingediend" state="completed" />
      <TimelineStep title="Controle" state="active" />
      <TimelineStep title="Controle door een medewerker" substep state="completed" />
      <TimelineStep title="Controle van uw documenten" substep state="active" />
      <TimelineStep title="Controle door een specialist" substep />
      <TimelineStep title="Besluit" />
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
      <TimelineStep title="Aanvraag ingediend" state="completed" />
      <TimelineStep title="Aanvraag beoordelen" state="active" />
      <TimelineStep title="Besluit" />
    </Timeline>
  ),
  name: 'Onzeker begin en einde',
};

export const SingleStep: Story = {
  render: (args) => (
    <Timeline {...args}>
      <TimelineStep
        title="Aanvraag ingediend"
        state="completed"
        date="1 januari 2000"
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
      <TimelineStep
        title="Aanvraag ingediend bij de Rijksdienst voor Ondernemend Nederland via het online formulier"
        state="completed"
        date="Ontvangen op maandag 1 januari 2000 om 12:00 uur, verwerkt op dinsdag 2 januari 2000"
        dateTime="2000-01-01T12:00"
        description="Wij hebben uw aanvraag ontvangen en controleren of alle gegevens compleet zijn."
      />
      <TimelineStep
        title={
          <>
            Besluit over <strong>uw aanvraag</strong> volgt
          </>
        }
        state="active"
      />
      <TimelineStep
        title="Controle van uw documenten"
        substep
        state="active"
        description="Een medewerker controleert de documenten die u heeft meegestuurd."
      />
      <TimelineStep title="Uitbetaling">
        <Paragraph noSpacing>Extra inhoud van de stap, als children meegegeven.</Paragraph>
      </TimelineStep>
    </Timeline>
  ),
  name: 'Lange en opgemaakte teksten',
};
