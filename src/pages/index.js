
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title="首頁"
      description="Violet's MIS Lab｜資訊管理知識庫"
    >
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>
            INFORMATION SYSTEMS · PROJECT MANAGEMENT
          </p>

          <h1>Violet's MIS Lab</h1>

          <h2>
            從理論到實務，建立資訊管理的知識體系。
          </h2>

          <p className={styles.description}>
            一本持續擴充的 MIS 線上教科書，
            也是記錄跨領域學習、企業案例分析
            與專案管理實務的個人知識庫。
          </p>

          <Link
            className="button button--primary button--lg"
           to="/docs/mis-intro"

          >
            開始閱讀
          </Link>
        </section>

  
<section className={styles.cards}>

  <Link
   to="/docs/mis-intro"
    className={styles.card}
  >
    <span>01 / KNOWLEDGE</span>
    <h3>管理資訊系統</h3>
    <p>
      整理 MIS 核心理論、資訊系統、
      組織管理與企業決策。
    </p>
  </Link>

  <Link
    to="/docs/project-management"
    className={styles.card}
  >
    <span>02 / PRACTICE</span>
    <h3>企業案例與專案管理</h3>
    <p>
      從企業問題出發，探索需求分析、
      系統導入與跨部門協作。
    </p>
  </Link>

  <Link
    to="/docs/research-notes"
    className={styles.card}
  >
    <span>03 / RESEARCH</span>
    <h3>研究與學習紀錄</h3>
    <p>
      累積文獻閱讀、研究方法及
      未來資管碩士階段的學習成果。
    </p>
  </Link>

</section>

      </main>
    </Layout>
  );
}
