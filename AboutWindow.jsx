import { motion } from 'framer-motion'

const skills = [
  { label: 'Operating Systems', level: 85, color: '#0078d4' },
  { label: 'DBMS & SQL', level: 80, color: '#e95420' },
  { label: 'Data Structures', level: 90, color: '#27c93f' },
  { label: 'Computer Networks', level: 75, color: '#ffbd2e' },
  { label: 'C / C++', level: 88, color: '#00d4aa' },
  { label: 'Python', level: 82, color: '#ff006e' },
]

export default function AboutWindow({ theme }) {
  return (
    <div style={{ padding: '2rem', color: '#ddd', fontFamily: theme.fontFamily, height: '100%', overflowY: 'auto' }}>
      {/* Hero */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {/* Avatar */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', inset: -8,
              borderRadius: '50%',
              border: `2px dashed ${theme.accent}50`,
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', inset: -16,
              borderRadius: '50%',
              border: `1px dashed ${theme.accent}25`,
            }}
          />
          <div style={{
            width: 120, height: 120, borderRadius: '50%',
            background: `linear-gradient(135deg, ${theme.accent}40, ${theme.accent}10)`,
            border: `3px solid ${theme.accent}60`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '3rem',
            boxShadow: `0 0 30px ${theme.accent}30`,
            position: 'relative', zIndex: 1,
          }}>
            👨‍💻
          </div>

          {/* Pulse rings */}
          {[1,2].map(i => (
            <motion.div key={i}
              animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                border: `2px solid ${theme.accent}`,
              }}
            />
          ))}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 200 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '0.5rem' }}>
              &gt; whoami
            </div>
            <h1 style={{
              fontFamily: "'Orbitron', sans-serif", fontSize: '1.8rem', fontWeight: 900,
              color: '#fff', marginBottom: '0.4rem',
              textShadow: `0 0 20px ${theme.accent}60`,
            }}>
              Alex Kumar
            </h1>
            <div style={{ color: theme.accent, fontSize: '0.9rem', marginBottom: '0.8rem', fontWeight: 500 }}>
              B.Tech IT Student · Systems Enthusiast
            </div>
            <div style={{
              padding: '0.8rem', borderRadius: '8px',
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid rgba(255,255,255,0.06)`,
              fontSize: '0.82rem', color: '#999', lineHeight: 1.7,
            }}>
              Final year IT student passionate about <span style={{ color: theme.accent }}>operating systems</span>, <span style={{ color: '#27c93f' }}>databases</span>, <span style={{ color: '#ffbd2e' }}>algorithms</span> and <span style={{ color: '#ff006e' }}>networking</span>. I build things that compute, store, connect and solve.
            </div>
          </motion.div>

          {/* Quick stats */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Projects', value: '12+', icon: '🚀' },
              { label: 'CGPA', value: '8.9', icon: '📊' },
              { label: 'LeetCode', value: '200+', icon: '⚡' },
              { label: 'Certifications', value: '6', icon: '🏆' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                style={{
                  padding: '0.6rem 1rem', borderRadius: '8px',
                  background: `${theme.accent}10`,
                  border: `1px solid ${theme.accent}30`,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1rem' }}>{s.icon}</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: theme.accent, fontFamily: "'Orbitron', sans-serif" }}>{s.value}</div>
                <div style={{ fontSize: '0.6rem', color: '#666' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills bars */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
          &gt; cat skills.txt
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {skills.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.78rem', color: '#aaa' }}>
                <span>{s.label}</span>
                <span style={{ color: s.color, fontFamily: "'JetBrains Mono', monospace" }}>{s.level}%</span>
              </div>
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.level}%` }}
                  transition={{ duration: 1, delay: 0.4 + i * 0.07, ease: 'easeOut' }}
                  style={{ height: '100%', background: s.color, borderRadius: '2px', boxShadow: `0 0 8px ${s.color}60` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
          &gt; git log --oneline education
        </div>
        {[
          { year: '2022–Present', title: 'B.Tech Information Technology', org: 'Anna University, Coimbatore', note: 'CGPA: 8.9/10' },
          { year: '2022', title: 'Higher Secondary (XII)', org: 'State Board', note: '94.5%' },
          { year: '2020', title: 'Secondary (X)', org: 'State Board', note: '96%' },
        ].map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            style={{ display: 'flex', gap: '1rem', marginBottom: '0.8rem', alignItems: 'flex-start' }}
          >
            <div style={{ flexShrink: 0, paddingTop: '0.1rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: theme.accent, boxShadow: `0 0 8px ${theme.accent}` }} />
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', color: theme.accent, fontFamily: "'JetBrains Mono', monospace", marginBottom: '0.1rem' }}>{item.year}</div>
              <div style={{ fontSize: '0.85rem', color: '#ddd', fontWeight: 500 }}>{item.title}</div>
              <div style={{ fontSize: '0.75rem', color: '#666' }}>{item.org} · {item.note}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
