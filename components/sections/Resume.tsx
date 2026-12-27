'use client';
import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { profile, education, certificates, strengths, community } from '@/content.config';
import { useLanguage } from '@/components/LanguageProvider';

export default function Resume({ sectionRef }: { sectionRef?: React.RefObject<HTMLElement> }) {
  const { t } = useLanguage();
  return (
    <section id="resume" ref={sectionRef} aria-label="Resume" className="section" style={{ textAlign: 'center', maxWidth: 600 }}>
      <p className="section-file-comment" style={{ textAlign: 'left' }}>
        {t('resume_file')}
      </p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-h2" style={{ marginBottom: 12 }}>
          <span className="glow-accent">{t('resume_title')}</span>
        </h2>

        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 36, lineHeight: 1.6 }}>
          {t('resume_preview')}
        </p>

        {/* PDF preview frame */}
        <div style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '28px 24px',
          marginBottom: 28,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 13,
          color: 'var(--text-muted)',
          textAlign: 'left',
        }}>
          <div style={{ color: 'var(--syn-comment)', marginBottom: 8 }}>{'// Rawan_Said_Alsiyabi_CV.pdf'}</div>
          <div><span style={{ color: 'var(--syn-keyword)' }}>Name:     </span>{profile.name}</div>
          <div><span style={{ color: 'var(--syn-keyword)' }}>Role:     </span>{profile.role}</div>
          <div><span style={{ color: 'var(--syn-keyword)' }}>Location: </span>{profile.basedIn}</div>
          <div><span style={{ color: 'var(--syn-keyword)' }}>Email:    </span>{profile.email}</div>
          <div><span style={{ color: 'var(--syn-keyword)' }}>Status:   </span><span style={{ color: '#3fb950' }}>{t('available')}</span></div>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 36 }}>
          <a href="/resume.pdf" download className="btn-primary" style={{ fontSize: 14, padding: '12px 24px' }}>
            <Download size={16} />
            {t('resume_download')}
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: 14, padding: '12px 24px' }}>
            <ExternalLink size={16} />
            {t('resume_open_tab')}
          </a>
        </div>

        {/* Education + Certifications */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 24,
          textAlign: 'left',
        }}>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--syn-comment)', marginBottom: 12 }}>
              {'// education'}
            </p>
            {education.map(e => (
              <div key={e.degree} style={{ marginBottom: 14 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{e.degree}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{e.institution}</p>
                <p style={{ fontSize: 11, color: 'var(--syn-comment)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {e.start} — {e.end}{e.status === 'expected' ? ' (expected)' : ''}
                </p>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--syn-comment)', marginBottom: 12 }}>
              {'// certifications'}
            </p>
            {certificates.map(c => (
              <div key={c.title} style={{ marginBottom: 10 }}>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.title}</p>
                <p style={{ fontSize: 11, color: 'var(--syn-comment)', fontFamily: 'JetBrains Mono, monospace' }}>{c.date}</p>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--syn-comment)', marginBottom: 12 }}>
              {'// strengths'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {strengths.map(s => (
                <span key={s} className="tag-pill">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--syn-comment)', marginBottom: 12 }}>
              {'// community & memberships'}
            </p>
            {community.map(c => (
              <div key={c.label} style={{ marginBottom: 10 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{c.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
