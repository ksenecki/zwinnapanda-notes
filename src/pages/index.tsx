import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import recentNotes from '@site/src/generated/recentNotes';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <div className="row">
          <div className={clsx('col col--10', styles.heroContent)}>
            <img
              src="/zwinnapanda-notes/img/panda-home.png"
              alt="Zwinna Panda"
              className={styles.pandaImg}
            />
            <Heading as="h1" className="hero__title">
              {siteConfig.title}
            </Heading>
            <p className="hero__subtitle">{siteConfig.tagline}</p>
            <blockquote className={styles.quote}>
              <p>
                When you need me but do not want me, then I must stay.
                <br />
                When you want me but no longer need me, then I have to go.
              </p>
              <cite>- Nany McPhee</cite>
            </blockquote>
            <div className={styles.buttons}>
              <Link
                className={`button button--primary button--lg ${styles.primaryButton}`}
                to="/docs/start-here/about-these-notes">
                Start Reading the Handbook <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <aside className={clsx('col col--2', styles.recentNotes)}>
            <Heading as="h2" className={styles.recentNotesTitle}>
              New notes
            </Heading>
            <ul className={styles.recentNotesList}>
              {recentNotes.map(({title, docId}) => (
                <li key={docId}>
                  <Link to={`/docs/${docId}`}>{title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}