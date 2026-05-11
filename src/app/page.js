'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Mail, Download, BrainCircuit, Cpu, BookOpen, Briefcase, Sparkles } from 'lucide-react';

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.1-.34 6.36-1.54 6.36-7a5.2 5.2 0 0 0-1.5-3.8c.15-.38.65-1.8-.15-3.75 0 0-1.25-.4-4 1.45a13.6 13.6 0 0 0-7 0c-2.75-1.85-4-1.45-4-1.45-.8 1.95-.3 3.37-.15 3.75A5.2 5.2 0 0 0 3 8.98c0 5.46 3.25 6.66 6.35 7A4.8 4.8 0 0 0 8.3 19v3"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);
import styles from './page.module.css';
import { projects, stats, career, education } from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

function getProjectIcon(category) {
  switch (category) {
    case 'saas': return <BrainCircuit size={20} className={styles.projectIcon} />;
    case 'edtech': return <BookOpen size={20} className={styles.projectIcon} />;
    case 'iot': return <Cpu size={20} className={styles.projectIcon} />;
    case 'outbound': return <Briefcase size={20} className={styles.projectIcon} />;
    case 'side': return <Sparkles size={20} className={styles.projectIcon} />;
    default: return <BrainCircuit size={20} className={styles.projectIcon} />;
  }
}

function ProjectCard({ project, category }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      className={styles.projectCard}
      onClick={() => setIsOpen(!isOpen)}
      variants={fadeUp}
    >
      <div className={styles.projectHeader}>
        <div className={styles.projectTitleWrapper}>
          {getProjectIcon(category)}
          <div>
            <h3 className={styles.projectName}>{project.name}</h3>
            <p className={styles.projectType}>{project.type}</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Plus className={styles.expandIcon} size={20} />
        </motion.div>
      </div>
      
      <div className={styles.projectDescWrapper}>
        <p className={`${styles.projectDesc} ${!isOpen ? styles.projectDescTruncated : ''}`}>
          {project.desc}
        </p>
        {!isOpen && <div className={styles.readMoreOverlay}></div>}
      </div>
      
      <div className={styles.projectTags}>
        {project.tags.map(([tag, colorClass], index) => {
          const className = colorClass ? `${styles.tag} ${styles['tag' + colorClass.charAt(0).toUpperCase() + colorClass.slice(1)]}` : `${styles.tag} ${styles.tagDefault}`;
          return <span key={index} className={className}>{tag}</span>;
        })}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className={styles.detailPanel}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Impact</span>
                <span className={styles.detailValue}>{project.impact}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>My Role</span>
                <span className={styles.detailValue}>{project.role}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Skills</span>
                <span className={styles.detailValue}>{project.skills}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <div className={styles.pageWrapper}>
      <main className={styles.container}>
        <motion.section 
          className={styles.hero}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div className={styles.dpContainer} variants={fadeUp}>
            <img src="/Avinash.JPG" alt="Avinash Dara" className={styles.dp} />
          </motion.div>
          
          <motion.p className={styles.heroTag} variants={fadeUp}>
            Lead Product Manager · AI Systems · Enterprise SaaS
          </motion.p>
          
          <motion.h1 className={styles.heroName} variants={fadeUp}>
            Avinash Dara
          </motion.h1>
          
          <motion.p className={styles.heroTitle} variants={fadeUp}>
            13+ years driving AI-first product strategy, growth, and platform innovation. I build AI agents, design signal architectures, and ship learning systems that change how people work. Open to Lead/Principal PM and Director of Product opportunities.
          </motion.p>
          
          <motion.div className={styles.heroPills} variants={fadeUp}>
            {['Product Strategy', 'LLMs', 'LangChain', 'CrewAI', 'RAG', 'Cursor', 'v0', 'Replit', 'Lovable', 'Vercel', 'Git'].map(pill => (
              <span key={pill} className={styles.pill}>{pill}</span>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>At a glance</motion.h2>
          <div className={styles.statsGrid}>
            {stats.map((stat, i) => (
              <motion.div key={i} className={styles.statCard} variants={fadeUp}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Enterprise SaaS</motion.h2>
          <div className={styles.projectList}>
            {projects.saas.map((project, i) => (
              <ProjectCard key={i} project={project} category="saas" />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>EdTech</motion.h2>
          <div className={styles.projectList}>
            {projects.edtech.map((project, i) => (
              <ProjectCard key={i} project={project} category="edtech" />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Enterprise IoT & Hardware</motion.h2>
          <div className={styles.projectList}>
            {projects.enterprise_iot.map((project, i) => (
              <ProjectCard key={i} project={project} category="iot" />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Outbound / Career Artifacts</motion.h2>
          <div className={styles.projectList}>
            {projects.outbound.map((project, i) => (
              <ProjectCard key={i} project={project} category="outbound" />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Solo Exploration / Side Hustles</motion.h2>
          <div className={styles.projectList}>
            {projects.side.map((project, i) => (
              <ProjectCard key={i} project={project} category="side" />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Career arc</motion.h2>
          <div className={styles.careerTimeline}>
            {career.map((job, i) => (
              <motion.div key={i} className={styles.careerRow} variants={fadeUp}>
                <div className={styles.careerYear}>{job.year}</div>
                <div>
                  <div className={styles.careerCo}>{job.company}</div>
                  <div className={styles.careerRole}>{job.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Education</motion.h2>
          <div className={styles.careerTimeline}>
            {education.map((edu, i) => (
              <motion.div key={i} className={styles.careerRow} variants={fadeUp}>
                <div className={styles.careerYear}>{edu.year}</div>
                <div>
                  <div className={styles.careerCo}>{edu.institution}</div>
                  <div className={styles.careerRole}>{edu.degree}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 className={styles.sectionLabel} variants={fadeUp}>Get in touch</motion.h2>
          <motion.div className={styles.contactRow} variants={fadeUp}>
            <a href="https://www.linkedin.com/in/avinashdara" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
              <LinkedinIcon /> LinkedIn
            </a>
            <a href="mailto:avinash.warrior@gmail.com" className={styles.contactLink}>
              <Mail size={18} /> Email
            </a>
            <a href="/Resume_Avinash_Dara_2026.pdf" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
              <Download size={18} /> Resume
            </a>
            <a href="https://github.com/avinashdara" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
              <GithubIcon /> GitHub
            </a>
          </motion.div>
        </motion.section>
      </main>
    </div>
  );
}
