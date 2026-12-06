import React from 'react';

import { Reveal, ScrambleLabel } from '@/components/pages/resume/motion';
import styles from '@/components/pages/resume/resume.module.css';

const AREAS = [
  'Banking Features',
  'Platform Modernization',
  'AI / Developer Tooling',
  'Observability',
  'Engineering Leadership',
  'Mentorship',
];

const Skills = () => {
  return (
    <Reveal as="section" delay={80} className={styles.card} aria-labelledby="resume-role">
      <ScrambleLabel>current role</ScrambleLabel>
      <div className={styles.roleHead}>
        <h2 id="resume-role" className={styles.roleTitle}>
          American Express
        </h2>
        <span className={styles.roleMeta}>
          Software Engineer · Banking &amp; Servicing Platform · 2024–Present
        </span>
      </div>
      <p className={styles.summary}>
        Full-stack engineer on the Internal Servicing Platform (ISP) at American Express, focused on
        Banking modernization. Delivered 8+ customer-facing features end-to-end — from requirements
        through production — while owning cross-team coordination, observability, and AI tooling
        that accelerated engineering productivity across the org.
      </p>

      <ScrambleLabel as="h3">areas of work</ScrambleLabel>
      <ul className={styles.chips} aria-label="Areas of Work">
        {AREAS.map((area) => (
          <li key={area} className={styles.chip} style={{ listStyle: 'none' }}>
            {area}
          </li>
        ))}
      </ul>
    </Reveal>
  );
};

export default Skills;
