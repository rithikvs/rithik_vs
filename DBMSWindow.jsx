import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const DB = {
  students: [
    { id: 1, name: 'Alice Kumar', dept: 'IT', cgpa: 9.2, year: 3 },
    { id: 2, name: 'Bob Singh', dept: 'CS', cgpa: 8.7, year: 2 },
    { id: 3, name: 'Carol Raj', dept: 'IT', cgpa: 9.5, year: 4 },
    { id: 4, name: 'Dave Nair', dept: 'EC', cgpa: 7.8, year: 1 },
    { id: 5, name: 'Eve Patel', dept: 'IT', cgpa: 8.9, year: 3 },
  ],
  courses: [
    { code: 'CS101', name: 'OS', credits: 4, dept: 'CS' },
    { code: 'CS102', name: 'DBMS', credits: 4, dept: 'CS' },
    { code: 'CS103', name: 'DSA', credits: 4, dept: 'CS' },
    { code: 'CS104', name: 'CN', credits: 3, dept: 'CS' },
  ],
  enrollments: [
    { sid: 1, code: 'CS101', grade: 'A' },
    { sid: 1, code: 'CS102', grade: 'A+' },
    { sid: 2, code: 'CS101', grade: 'B+' },
    { sid: 3, code: 'CS103', grade: 'A+' },
    { sid: 5, code: 'CS102', grade: 'A' },
  ],
}

const SAMPLE_QUERIES = [
  { label: 'All Students', sql: 'SELECT * FROM students' },
  { label: 'IT Students', sql: "SELECT * FROM students WHERE dept = 'IT'" },
  { label: 'Top CGPA', sql: 'SELECT * FROM students ORDER BY cgpa DESC LIMIT 3' },
  { label: 'All Courses', sql: 'SELECT * FROM courses' },
  { label: 'JOIN', sql: "SELECT s.name, c.name as course, e.grade\nFROM students s\nJOIN enrollments e ON s.id = e.sid\nJOIN courses c ON e.code = c.code" },
  { label: 'AVG CGPA', sql: 'SELECT dept, AVG(cgpa) as avg_cgpa\nFROM students\nGROUP BY dept' },
]

function runQuery(sql) {
  const s = sql.toLowerCase().trim()
  try {
    if (s.includes('from students') && s.includes('join enrollments') && s.includes('join courses')) {
      return DB.enrollments.map(e => {
        const student = DB.students.find(st => st.id === e.sid)
        const course = DB.courses.find(c => c.code === e.code)
        return { name: student?.name, course: course?.name, grade: e.grade }
      })
    }
    if (s.includes('avg(cgpa)') && s.includes('group by dept')) {
      const groups = {}
      DB.students.forEach(st => {
        if (!groups[st.dept]) groups[st.dept] = []
        groups[st.dept].push(st.cgpa)
      })
      return Object.entries(groups).map(([dept, cgpas]) => ({
        dept, avg_cgpa: (cgpas.reduce((a, b) => a + b, 0) / cgpas.length).toFixed(2)
      }))
    }
    if (s.includes('from courses')) return DB.courses
    if (s.includes('from enrollments')) return DB.enrollments
    if (s.includes('from students')) {
      let rows = [...DB.students]
      if (s.includes("where dept = 'it'")) rows = rows.filter(r => r.dept === 'IT')
      if (s.includes('order by cgpa desc')) rows.sort((a, b) => b.cgpa - a.cgpa)
      if (s.includes('limit 3')) rows = rows.slice(0, 3)
      return rows
    }
    return [{ error: 'Query not recognized. Try sample queries!' }]
  } catch (e) {
    return [{ error: e.message }]
  }
}

const normalForms = [
  { nf: '1NF', rule: 'Atomic values, no repeating groups', status: '✅', color: '#27c93f' },
  { nf: '2NF', rule: '1NF + No partial dependencies on PK', status: '✅', color: '#27c93f' },
  { nf: '3NF', rule: '2NF + No transitive dependencies', status: '✅', color: '#27c93f' },
  { nf: 'BCNF', rule: 'Every determinant is a candidate key', status: '⚠️', color: '#ffbd2e' },
  { nf: '4NF', rule: 'No multi-valued dependencies', status: '❌', color: '#ff5555' },
]

const TABS = ['SQL Lab', 'B+ Tree', 'Normal Forms']

function BPlusTree({ theme }) {
  const nodes = [
    { id: 'root', values: [25, 50], x: 280, y: 20, isLeaf: false },
    { id: 'n1', values: [10, 15], x: 100, y: 100, isLeaf: false },
    { id: 'n2', values: [35, 40], x: 280, y: 100, isLeaf: false },
    { id: 'n3', values: [60, 75], x: 460, y: 100, isLeaf: false },
    { id: 'l1', values: [5, 8], x: 20, y: 190, isLeaf: true },
    { id: 'l2', values: [10, 12], x: 110, y: 190, isLeaf: true },
    { id: 'l3', values: [15, 20], x: 200, y: 190, isLeaf: true },
    { id: 'l4', values: [25, 30], x: 290, y: 190, isLeaf: true },
    { id: 'l5', values: [35, 38], x: 380, y: 190, isLeaf: true },
    { id: 'l6', values: [50, 55], x: 460, y: 190, isLeaf: true },
    { id: 'l7', values: [60, 70], x: 550, y: 190, isLeaf: true },
  ]

  const edges = [
    ['root', 'n1'], ['root', 'n2'], ['root', 'n3'],
    ['n1', 'l1'], ['n1', 'l2'], ['n1', 'l3'],
    ['n2', 'l3'], ['n2', 'l4'], ['n2', 'l5'],
    ['n3', 'l5'], ['n3', 'l6'], ['n3', 'l7'],
  ]

  const [hovered, setHovered] = useState(null)

  return (
    <div>
      <div style={{ fontSize: '0.72rem', color: '#666', marginBottom: '0.8rem', fontFamily: "'JetBrains Mono', monospace" }}>
        B+ Tree Index Structure — Height: 3 | Order: 3 | Leaves linked →
      </div>
      <div style={{ position: 'relative', height: 270, overflow: 'hidden' }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {edges.map(([a, b]) => {
            const na = nodes.find(n => n.id === a), nb = nodes.find(n => n.id === b)
            return <line key={`${a}-${b}`} x1={na.x + 35} y1={na.y + 18} x2={nb.x + 35} y2={nb.y} stroke={theme.accent + '40'} strokeWidth="1.5" strokeDasharray="4,2" />
          })}
          {/* Leaf links */}
          {nodes.filter(n => n.isLeaf).map((n, i, arr) => i < arr.length - 1 && (
            <line key={`leaf-${i}`} x1={n.x + 70} y1={n.y + 9} x2={arr[i+1].x} y2={arr[i+1].y + 9} stroke={theme.accent + '60'} strokeWidth="1.5" />
          ))}
        </svg>

        {nodes.map(node => (
          <motion.div key={node.id}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, zIndex: 20 }}
            onHoverStart={() => setHovered(node.id)}
            onHoverEnd={() => setHovered(null)}
            style={{
              position: 'absolute', left: node.x, top: node.y,
              display: 'flex', borderRadius: '6px', overflow: 'hidden',
              border: `1.5px solid ${hovered === node.id ? theme.accent : theme.accent + '40'}`,
              boxShadow: hovered === node.id ? `0 0 12px ${theme.accent}60` : 'none',
              zIndex: hovered === node.id ? 20 : 1,
              transition: 'all 0.2s',
            }}>
            {node.values.map((v, i) => (
              <div key={i} style={{
                width: 34, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace",
                background: node.isLeaf ? `${theme.accent}15` : `${theme.accent}25`,
                color: node.isLeaf ? '#aaa' : theme.accent,
                borderRight: i < node.values.length - 1 ? `1px solid ${theme.accent}30` : 'none',
              }}>{v}</div>
            ))}
          </motion.div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.65rem', color: '#666', fontFamily: "'JetBrains Mono', monospace" }}>
        <span>🔵 Internal nodes: routing keys</span>
        <span>🟢 Leaf nodes: actual data + linked list</span>
      </div>
    </div>
  )
}

export default function DBMSWindow({ theme }) {
  const [tab, setTab] = useState('SQL Lab')
  const [query, setQuery] = useState('SELECT * FROM students')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const executeQuery = () => {
    try {
      const rows = runQuery(query)
      if (rows[0]?.error) { setError(rows[0].error); setResult(null) }
      else { setResult(rows); setError(null) }
    } catch (e) { setError(e.message); setResult(null) }
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', color: '#ddd', fontFamily: theme.fontFamily }}>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: '2px', padding: '0.8rem 1rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {TABS.map(t => (
          <motion.button key={t} whileHover={{ scale: 1.02 }} onClick={() => setTab(t)}
            style={{
              padding: '6px 14px', borderRadius: '8px 8px 0 0', border: 'none', fontSize: '0.72rem', cursor: 'pointer',
              background: tab === t ? 'rgba(255,255,255,0.06)' : 'transparent',
              color: tab === t ? theme.accent : '#666',
              borderBottom: tab === t ? `2px solid ${theme.accent}` : '2px solid transparent',
              fontFamily: "'JetBrains Mono', monospace", transition: 'all 0.2s',
            }}>
            {t}
          </motion.button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

            {tab === 'SQL Lab' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {/* Sample queries */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {SAMPLE_QUERIES.map(q => (
                    <motion.button key={q.label} whileHover={{ scale: 1.05 }} onClick={() => setQuery(q.sql)}
                      style={{ padding: '3px 10px', borderRadius: '5px', border: `1px solid ${theme.accent}30`, background: `${theme.accent}10`, color: theme.accent, fontSize: '0.65rem', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>
                      {q.label}
                    </motion.button>
                  ))}
                </div>

                {/* Editor */}
                <div style={{ position: 'relative' }}>
                  <textarea
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    rows={4}
                    style={{
                      width: '100%', background: '#0a0c10', border: `1px solid ${theme.accent}30`,
                      borderRadius: '8px', color: '#e06c75', fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.78rem', padding: '0.8rem', outline: 'none', resize: 'vertical',
                      lineHeight: 1.7,
                    }}
                    onKeyDown={e => { if (e.key === 'Enter' && e.ctrlKey) executeQuery() }}
                  />
                  <div style={{ fontSize: '0.6rem', color: '#444', marginTop: '2px', fontFamily: "'JetBrains Mono', monospace" }}>Ctrl+Enter to execute</div>
                </div>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={executeQuery}
                  style={{
                    padding: '8px 20px', borderRadius: '8px', border: 'none',
                    background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}cc)`,
                    color: '#fff', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 600, width: 'fit-content',
                    boxShadow: `0 0 15px ${theme.accent}50`, fontFamily: "'JetBrains Mono', monospace",
                  }}>
                  ▶ EXECUTE QUERY
                </motion.button>

                {error && (
                  <div style={{ padding: '0.6rem', background: 'rgba(255,85,85,0.1)', border: '1px solid #ff555540', borderRadius: '6px', color: '#ff5555', fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace" }}>
                    ERROR: {error}
                  </div>
                )}

                {result && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    style={{ overflowX: 'auto' }}>
                    <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '6px', fontFamily: "'JetBrains Mono', monospace" }}>
                      {result.length} rows returned
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace" }}>
                      <thead>
                        <tr style={{ background: `${theme.accent}15` }}>
                          {Object.keys(result[0]).map(k => (
                            <th key={k} style={{ padding: '6px 10px', color: theme.accent, textAlign: 'left', borderBottom: `1px solid ${theme.accent}30`, fontWeight: 500, whiteSpace: 'nowrap' }}>{k}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.map((row, i) => (
                          <motion.tr key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                            style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                            {Object.values(row).map((v, j) => (
                              <td key={j} style={{ padding: '5px 10px', color: '#ccc', whiteSpace: 'nowrap' }}>{String(v)}</td>
                            ))}
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}
              </div>
            )}

            {tab === 'B+ Tree' && <BPlusTree theme={theme} />}

            {tab === 'Normal Forms' && (
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
                  NORMALIZATION FORMS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {normalForms.map((nf, i) => (
                    <motion.div key={nf.nf} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                      whileHover={{ x: 4 }}
                      style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem', borderRadius: '8px', background: `${nf.color}08`, border: `1px solid ${nf.color}25` }}>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.8rem', color: nf.color, width: 50, flexShrink: 0 }}>{nf.nf}</div>
                      <div style={{ fontSize: '0.75rem', color: '#aaa', flex: 1, fontFamily: "'JetBrains Mono', monospace" }}>{nf.rule}</div>
                      <div style={{ fontSize: '1rem' }}>{nf.status}</div>
                    </motion.div>
                  ))}
                </div>
                <div style={{ marginTop: '1.5rem', padding: '1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', fontSize: '0.72rem', color: '#888', fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.7 }}>
                  <div style={{ color: theme.accent, marginBottom: '0.4rem' }}>ACID Properties:</div>
                  Atomicity → all or nothing | Consistency → valid state | Isolation → concurrent txns independent | Durability → committed = permanent
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
