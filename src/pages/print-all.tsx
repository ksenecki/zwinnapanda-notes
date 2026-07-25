import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import useBaseUrl from '@docusaurus/useBaseUrl';
import printAllContent from '@site/src/generated/printAllContent';

import styles from './print-all.module.css';

export default function PrintAll(): ReactNode {
  const assetsBase = useBaseUrl('/assets');
  const imgBase = useBaseUrl('/img');

  // Rewrite root-relative asset paths so they resolve correctly under the site's baseUrl.
  const content = printAllContent
    .replaceAll('](/assets/', `](${assetsBase}/`)
    .replaceAll('](/img/', `](${imgBase}/`);

  return (
    <Layout
      title="Print All Notes"
      description="A single printable page containing the entire ZwinnaPanda Notes handbook.">
      <div className={styles.noticeBar}>
        <p>
          This page combines every page of the handbook into one document. Use
          your browser&apos;s print dialog (Ctrl/Cmd+P) and choose &quot;Save
          as PDF&quot; to export the whole handbook.
        </p>
      </div>
      <article className={`container margin-vert--lg ${styles.printArticle}`}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </article>
    </Layout>
  );
}