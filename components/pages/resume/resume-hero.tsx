import type { FC } from 'react';

import { Reveal, Typewriter } from './motion';
import styles from './resume.module.css';
import { Download, Github, Linkedin } from 'lucide-react';

import KentMiguelAvatar from '@/components/common/kentmiguel-avatar';

// -----------------------------------------------------------------------------
// Component: name, typed role line, and links (same links as the site header)
// -----------------------------------------------------------------------------

const ResumeHero: FC = () => {
  return (
    <Reveal as="section" className={`${styles.card} ${styles.hero}`} aria-label="Kent Miguel">
      <div className={styles.identity}>
        <KentMiguelAvatar size={64} />
        <div>
          <h1 className={styles.name}>Kent Miguel</h1>
          <div className={styles.intro}>
            <Typewriter text="> Software Engineer · American Express" />
          </div>
        </div>
      </div>
      <div className={styles.links}>
        <a
          className={styles.link}
          href="https://www.linkedin.com/in/kent-miguel/"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Linkedin aria-hidden="true" /> LinkedIn
        </a>
        <a
          className={styles.link}
          href="https://github.com/kmiguel10"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Github aria-hidden="true" /> GitHub
        </a>
        <a className={`${styles.link} ${styles.linkPrimary}`} href="/kentmiguel.pdf" download>
          <Download aria-hidden="true" /> Resume
        </a>
      </div>
    </Reveal>
  );
};

export default ResumeHero;
