import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import type { ReactElement } from 'react';
import styles from './design.module.css';

interface IDesign {
  id: string;
  label: string;
  description: string;
  modified: number;
  tag: string;
  experimental: boolean;
}

const dateFormat = new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const formatDate = (timestamp: number): string => dateFormat.format(new Date(timestamp));

export default function Design(): ReactElement {
  const { siteConfig } = useDocusaurusContext();
  const designs = usePluginData('docusaurus-plugin-design-pages') as IDesign[];
  const base = (siteConfig.customFields?.storybookIframeBase as string) ?? '/rvo';

  return (
    <Layout title="Designs" description="Overzicht van experimentele designs en voorbeeldpagina's">
      <Head>
        <meta name="robots" content="noindex, nofollow, noarchive, noimageindex, noai, noimageai" />
        <meta name="googlebot" content="noindex, nofollow" />
        <meta name="GPTBot" content="noindex, nofollow" />
      </Head>
      <main id="main" style={{ paddingBlockStart: 'var(--rvo-space-xl)', paddingBlockEnd: 'var(--rvo-space-3xl)' }}>
        <div className="rvo-max-width-layout rvo-max-width-layout--md rvo-max-width-layout-inline-padding--md rvo-layout-column rvo-layout-gap--xl">
          <Heading as="h1">Designs</Heading>
          <ul className={styles.list}>
            {designs.map((design) => (
              <li key={design.id} className={`rvo-card rvo-card--outline rvo-card--padding-sm ${styles.item}`}>
                <div className={styles.row}>
                  <span className="rvo-tag">{design.tag}</span>
                  {design.experimental && <span className="rvo-tag rvo-tag--warning">Experimenteel</span>}
                  {/* Plain anchor: the link leaves Docusaurus and opens the Storybook iframe. */}
                  {/* eslint-disable-next-line @docusaurus/no-html-links */}
                  <a
                    className="rvo-link rvo-link--no-underline"
                    href={`${base}/iframe.html?id=${design.id}&viewMode=story`}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    {design.label}
                  </a>
                  <small className={styles.date}>Gewijzigd op {formatDate(design.modified)}</small>
                </div>
                {design.description && (
                  <p className="rvo-paragraph rvo-paragraph--sm rvo-paragraph--no-spacing">{design.description}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </Layout>
  );
}
