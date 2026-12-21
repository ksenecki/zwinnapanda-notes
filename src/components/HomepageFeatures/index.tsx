import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  emoji: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Agile & Delivery',
    emoji: '🌀',
    description: (
      <>
        Scrum, Kanban, fluency models and real-world agility — frameworks that
        actually help teams ship.
      </>
    ),
  },
  {
    title: 'Product & Leadership',
    emoji: '🧭',
    description: (
      <>
        Discovery, prioritization, roadmaps, coaching and communication —
        everything a Product Owner and Scrum Master reach for daily.
      </>
    ),
  },
  {
    title: 'Metrics & Teams',
    emoji: '📈',
    description: (
      <>
        Evidence-based management, team health, culture and the metrics that
        actually matter.
      </>
    ),
  },
];

function Feature({title, emoji, description}: FeatureItem): ReactNode {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <span className={styles.featureEmoji}>{emoji}</span>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="row">
              {FeatureList.map((props, idx) => (
                <Feature key={idx} {...props} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}