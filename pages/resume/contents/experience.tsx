import React from 'react';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import clsx from 'clsx';

import { Reveal, ScrambleLabel } from '@/components/pages/resume/motion';
import styles from '@/components/pages/resume/resume.module.css';

// -----------------------------------------------------------------------------
// Content (unchanged wording; structured as data so it renders as a timeline)
// -----------------------------------------------------------------------------

type Bullet = string | { strong: string; text: string };
type Project = { title: string; bullets: Bullet[] };
type Group = {
  id: string;
  title: string;
  dates: string;
  years?: { year: string; projects: Project[] }[];
  projects?: Project[];
};

const GROUPS: Group[] = [
  {
    id: 'banking-delivery',
    title: 'Banking Feature Delivery',
    dates: '2025–2026',
    years: [
      {
        year: '2025',
        projects: [
          {
            title: 'Logging & Observability (ISP Logger + ELF)',
            bullets: [
              'Architected and delivered a unified observability framework across multiple Banking journeys, partnering with SRE to improve log quality and reduce diagnostic time',
              'Built analytics dashboards tracking load times, journey completion rates, and feature usage; drove adoption through two major releases (MVP1 & MVP2)',
            ],
          },
          {
            title: 'Account Restrictions Management',
            bullets: [
              'Built the Account Restrictions module from scratch — designed, integrated four REST APIs, and shipped to production with a 100% test pass rate and zero post-release defects',
              'Enabled fraud, compliance, and operations teams to manage restrictions directly in the servicing platform, reducing manual escalations',
            ],
          },
          {
            title: 'Customer Details – Service Alerts & Nordics Expansion',
            bullets: [
              'Migrated Service Alerts from a legacy architecture to a modern, scalable platform, introducing new backend services and APIs',
              'Led Nordics market expansion with localized UX for Email and Phone servicing, improving agent efficiency and reducing average call handling time',
            ],
          },
        ],
      },
      {
        year: '2026',
        projects: [
          {
            title: 'Business Savings Account (BSA)',
            bullets: [
              'Led ~42% of the total initiative scope (10 of 24 workstreams) to onboard a new line of business onto the Banking platform — covering transactions, holds, restrictions, limits, and rewards tracking',
              'Coordinated across 4 engineering teams; established reusable onboarding patterns that reduce future ramp-up time',
            ],
          },
          {
            title: 'Seamless Switch',
            bullets: [
              'Delivered product-switching and caller-switching capabilities across 4 Banking journeys, including eligibility validation, account token migration, and journey refresh logic',
              'Standardized behavior across unsupported product scenarios, improving consistency platform-wide',
            ],
          },
          {
            title: 'Bank Holds & Platform Migration',
            bullets: [
              'Designed and shipped Bank Holds as a net-new Banking journey, owning the full delivery lifecycle from implementation through deployment',
              'Contributed to a platform-wide architecture migration across 4 journeys, improving compatibility with the evolving centralized platform',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ai-tooling',
    title: 'AI Tooling & Innovation',
    dates: '2025–2026',
    projects: [
      {
        title: 'PKL Agents – AI Enablement Platform',
        bullets: [
          'Founded and maintain a centralized AI development platform for the engineering org, built on GitHub Copilot Skills',
          'Authored reusable coding agents covering logging integration, API patterns, data fetching, and context architecture — reducing onboarding time and improving consistency across teams',
          'Defined contribution standards and governance to scale adoption sustainably',
        ],
      },
      {
        title: 'Innovation Projects',
        bullets: [
          {
            strong: 'Function Finder',
            text: 'internal tooling to improve code discoverability and developer efficiency',
          },
          {
            strong: 'AuthCompare',
            text: 'built a diagnostic tool for authentication analysis and troubleshooting',
          },
          {
            strong: 'One Stop Solution',
            text: 'platform utility that simplifies common engineering workflows and integrations',
          },
        ],
      },
    ],
  },
  {
    id: 'platform-health',
    title: 'Platform Health & Engineering Standards',
    dates: '2025–2026',
    projects: [
      {
        title: 'Platform Metrics Governance',
        bullets: [
          'Owned platform health governance across two Banking services — ran recurring reviews covering security, reliability, maintainability, vulnerability scores, and code complexity',
          'Sustained A-grade platform health targets and drove remediation planning for identified risks',
        ],
      },
      {
        title: 'Engineering Excellence Champion',
        bullets: [
          'Established recurring Design Review sessions that improved architecture quality and decision-making consistency across the team',
          'Elevated documentation standards and contributed to the internal Developer Center',
        ],
      },
    ],
  },
  {
    id: 'leadership-mentorship',
    title: 'Leadership & Mentorship',
    dates: '2025–2026',
    projects: [
      {
        title: 'Engagement & Innovation Programs',
        bullets: [
          'Led the 5+ Learning Hub and created the 5+ Showcasing Program — a recurring forum for engineers to present AI and technical learnings, increasing knowledge-sharing across the org',
          'Organized the Innovation Ideas Showcase and facilitated ElevateX events, driving cross-team collaboration and idea generation',
        ],
      },
      {
        title: 'Mentorship',
        bullets: [
          'Mentored a junior engineer through weekly coaching sessions on architecture, delivery, and best practices — enabling independent feature ownership within months',
          'Deliberately involved two early-career engineers in AI tooling and platform initiatives to accelerate their technical growth',
          'Volunteered at a youth tech camp, leading hands-on sessions on Smart Devices and IoT',
        ],
      },
    ],
  },
];

// -----------------------------------------------------------------------------
// Pieces
// -----------------------------------------------------------------------------

const ProjectBlock = ({ project }: { project: Project }) => (
  <div className={styles.project}>
    <h4 className={styles.projectTitle}>{project.title}</h4>
    <ul className={styles.bullets}>
      {project.bullets.map((b) =>
        typeof b === 'string' ? (
          <li key={b}>{b}</li>
        ) : (
          <li key={b.strong}>
            <strong>{b.strong}</strong> — {b.text}
          </li>
        ),
      )}
    </ul>
  </div>
);

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

const Experience = () => {
  return (
    <Reveal as="section" delay={160} className={styles.card} aria-labelledby="resume-experience">
      <ScrambleLabel>timeline</ScrambleLabel>
      <div className={styles.roleHead}>
        <h2 id="resume-experience" className={styles.roleTitle}>
          Experience
        </h2>
        <span className={styles.roleMeta}>American Express · ISP Banking Platform</span>
      </div>

      <AccordionPrimitive.Root
        type="multiple"
        defaultValue={[GROUPS[0].id]}
        className={styles.timeline}
        asChild
      >
        <ol>
          {GROUPS.map((group, i) => (
            <AccordionPrimitive.Item
              key={group.id}
              value={group.id}
              className={clsx(styles.entry, i === 0 && styles.entryNewest)}
              asChild
            >
              <Reveal as="li" delay={i * 70}>
                <AccordionPrimitive.Header asChild>
                  <h3 style={{ margin: 0 }}>
                    <AccordionPrimitive.Trigger className={styles.trigger}>
                      <span className={styles.entryTitle}>{group.title}</span>
                      <span className={styles.entryMeta}>
                        {group.dates}
                        <span className={styles.toggleSign} aria-hidden="true">
                          +
                        </span>
                      </span>
                    </AccordionPrimitive.Trigger>
                  </h3>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className={styles.content}>
                  <div className={styles.contentInner}>
                    {group.years?.map((y) => (
                      <div key={y.year}>
                        <div className={`${styles.label} ${styles.year}`}>{y.year}</div>
                        {y.projects.map((p) => (
                          <ProjectBlock key={p.title} project={p} />
                        ))}
                      </div>
                    ))}
                    {group.projects && (
                      <div>
                        {group.projects.map((p) => (
                          <ProjectBlock key={p.title} project={p} />
                        ))}
                      </div>
                    )}
                  </div>
                </AccordionPrimitive.Content>
              </Reveal>
            </AccordionPrimitive.Item>
          ))}
        </ol>
      </AccordionPrimitive.Root>
    </Reveal>
  );
};

export default Experience;
