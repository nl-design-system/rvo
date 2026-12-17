import { item2title } from '../helpers';
import { TokenBlock } from './TokenBlock';

type FontSizeDesignTokensProps = {
  tokens: any;
};

const remToPx = (rem: string) => `${16 * parseFloat(rem)}px`;

// Font sizes are fluid: `clamp(<min>, <preferred>, <max>)`. Show the range between the smallest and largest viewport.
const formatFontSize = (value: string) => {
  const [min, , max] = value.replace(/^clamp\(|\)$/g, '').split(/,\s*/);

  return `${remToPx(min)} - ${remToPx(max)}`;
};

const FontSizeDesignTokens = ({ tokens }: FontSizeDesignTokensProps) => {
  return (
    <div className="rvo-design-tokens__container" style={{ marginBlockEnd: 'var(--rvo-space-3xl)' }}>
      {tokens.map(({ name, path, attributes, value }) => {
        return (
          <TokenBlock
            key={name}
            title={item2title(attributes.item)}
            path={path}
            visual={<span style={{ fontSize: value, lineHeight: '1em' }}>Rijksdienst voor Ondernemend Nederland</span>}
            visualPosition="below"
            rows={[{ label: 'Waarde', value: formatFontSize(value) }]}
          />
        );
      })}
    </div>
  );
};

export default FontSizeDesignTokens;
