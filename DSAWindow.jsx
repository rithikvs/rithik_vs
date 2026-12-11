import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = { default: '#334155', active: '#f59e0b', sorted: '#10b981', pivot: '#ef4444', comparing: '#6366f1' }

function SortVisualizer({ theme }) {
  const [arr, setArr] = useState(() => Array.from({ length: 20 }, () => Math.floor(Math.random() * 90) + 10))
  const [states, setStates] = useState(() => Array(20).fill('default'))
  const [algo, setAlgo] = useState('Bubble Sort')
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState(80)
  const [comparisons, setComparisons] = useState(0)
  const [swaps, setSwaps] = useState(0)
  const stopRef = useRef(false)

  const sleep = (ms) => new Promise(r => setTimeout(r, ms))

  const reset = () => {
    stopRef.current = true
    setRunning(false)
    setArr(Array.from({ length: 20 }, () => Math.floor(Math.random() * 90) + 10))
    setStates(Array(20).fill('default'))
    setComparisons(0)
    setSwaps(0)
  }

  const runSort = async () => {
    stopRef.current = false
    setRunning(true)
    let a = [...arr]
    let comps = 0, swp = 0

    const update = (newArr, newStates) => {
      setArr([...newArr])
      setStates([...newStates])
    }

    if (algo === 'Bubble Sort') {
      for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
          if (stopRef.current) return
          const s = Array(a.length).fill('default')
          s[j] = 'comparing'; s[j+1] = 'comparing'
          for (let k = a.length - i; k < a.length; k++) s[k] = 'sorted'
          update(a, s); comps++; setComparisons(comps)
          await sleep(speed)
          if (a[j] > a[j+1]) {
            [a[j], a[j+1]] = [a[j+1], a[j]]; swp++; setSwaps(swp)
          }
        }
      }
    } else if (algo === 'Selection Sort') {
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i
        for (let j = i + 1; j < a.length; j++) {
          if (stopRef.current) return
          const s = Array(a.length).fill('default')
          for (let k = 0; k < i; k++) s[k] = 'sorted'
          s[minIdx] = 'pivot'; s[j] = 'comparing'
          update(a, s); comps++; setComparisons(comps)
          await sleep(speed)
          if (a[j] < a[minIdx]) minIdx = j
        }
        [a[i], a[minIdx]] = [a[minIdx], a[i]]; swp++; setSwaps(swp)
      }
    } else if (algo === 'Insertion Sort') {
      for (let i = 1; i < a.length; i++) {
        let key = a[i], j = i - 1
        while (j >= 0 && a[j] > key) {
          if (stopRef.current) return
          const s = Array(a.length).fill('default')
          s[j] = 'comparing'; s[j+1] = 'active'
          update(a, s); comps++; setComparisons(comps)
          await sleep(speed)
          a[j+1] = a[j]; j--; swp++; setSwaps(swp)
        }
        a[j+1] = key
      }
    } else if (algo === 'Quick Sort') {
      const quickSort = async (lo, hi) => {
        if (lo >= hi || stopRef.current) return
        let pivot = a[hi], pi = lo
        for (let j = lo; j < hi; j++) {
          if (stopRef.current) return
          const s = Array(a.length).fill('default')
          s[hi] = 'pivot'; s[j] = 'comparing'; s[pi] = 'active'
          update(a, s); comps++; setComparisons(comps)
          await sleep(speed)
          if (a[j] <= pivot) {
            [a[pi], a[j]] = [a[j], a[pi]]; pi++; swp++; setSwaps(swp)
          }
        }
        [a[pi], a[hi]] = [a[hi], a[pi]]
        await quickSort(lo, pi - 1)
        await quickSort(pi + 1, hi)
      }
      await quickSort(0, a.length - 1)
    }

    const finalS = Array(a.length).fill('sorted')
    update(a, finalS)
    setRunning(false)
  }

  const ALGOS = ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Quick Sort']
  const complexities = {
    'Bubble Sort': { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    'Selection Sort': { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    'Insertion Sort': { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    'Quick Sort': { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
  }

  const cx = complexities[algo]

  return (
    <div>
      {/* Controls */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '0.8rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {ALGOS.map(a => (
          <motion.button key={a} whileHover={{ scale: 1.05 }} disabled={running}
            onClick={() => { setAlgo(a); reset() }}
            style={{ padding: '3px 10px', borderRadius: '5px', border: 'none', fontSize: '0.65rem', cursor: 'pointer',
              background: algo === a ? theme.accent : 'rgba(255,255,255,0.06)',
              color: algo === a ? '#fff' : '#888', opacity: running ? 0.5 : 1,
              fontFamily: "'JetBrains Mono', monospace", transition: 'all 0.2s' }}>
            {a}
          </motion.button>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '0.6rem', color: '#555' }}>Speed:</span>
          <input type="range" min={20} max={300} value={speed} onChange={e => setSpeed(+e.target.value)}
            style={{ width: 60, accentColor: theme.accent }} />
        </div>
      </div>

      {/* Bars */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 130, marginBottom: '0.8rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', padding: '8px' }}>
        {arr.map((val, i) => (
          <motion.div key={i} layout
            animate={{ height: `${val}%`, backgroundColor: COLORS[states[i]] }}
            transition={{ height: { duration: 0.15 }, backgroundColor: { duration: 0.1 } }}
            style={{ flex: 1, borderRadius: '3px 3px 0 0', minWidth: 3,
              boxShadow: states[i] !== 'default' ? `0 0 6px ${COLORS[states[i]]}` : 'none' }} />
        ))}
      </div>

      {/* Stats and buttons */}
      <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={running ? () => { stopRef.current = true; setRunning(false) } : runSort}
          style={{ padding: '5px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer',
            background: running ? '#ff5555' : '#27c93f', color: '#000', fontSize: '0.72rem', fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace" }}>
          {running ? '■ STOP' : '▶ SORT'}
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }} onClick={reset} disabled={running}
          style={{ padding: '5px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: '#888', fontSize: '0.72rem', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>
          ↺ RESET
        </motion.button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace' " }}>
          <span style={{ color: '#f59e0b' }}>Comparisons: <b style={{ color: '#fff' }}>{comparisons}</b></span>
          <span style={{ color: '#6366f1' }}>Swaps: <b style={{ color: '#fff' }}>{swaps}</b></span>
        </div>
      </div>

      {/* Complexity */}
      <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.8rem', flexWrap: 'wrap' }}>
        {[['Best', cx.best, '#27c93f'], ['Avg', cx.avg, '#ffbd2e'], ['Worst', cx.worst, '#ff5555'], ['Space', cx.space, '#6366f1']].map(([k, v, c]) => (
          <div key={k} style={{ padding: '4px 10px', borderRadius: '6px', background: `${c}10`, border: `1px solid ${c}30`, fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#666' }}>{k}: </span><span style={{ color: c }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '0.8rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
        {Object.entries({ comparing: 'Comparing', active: 'Active', pivot: 'Pivot', sorted: 'Sorted' }).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.62rem', color: '#666' }}>
            <div style={{ width: 8, height: 8, borderRadius: '2px', background: COLORS[k] }} />
            {v}
          </div>
        ))}
      </div>
    </div>
  )
}

const dsaConcepts = [
  { name: 'Arrays', icon: '▦', complexity: 'Access O(1)', color: '#0078d4', desc: 'Contiguous memory, O(1) random access' },
  { name: 'Linked List', icon: '⊶', complexity: 'Search O(n)', color: '#27c93f', desc: 'Dynamic size, O(1) insert at head' },
  { name: 'Stack', icon: '⊤', complexity: 'Push/Pop O(1)', color: '#e95420', desc: 'LIFO - Last In First Out structure' },
  { name: 'Queue', icon: '⊢', complexity: 'Enq/Deq O(1)', color: '#ffbd2e', desc: 'FIFO - First In First Out structure' },
  { name: 'BST', icon: '⋈', complexity: 'Search O(log n)', color: '#6366f1', desc: 'Left < Root < Right. Balanced: O(log n)' },
  { name: 'Heap', icon: '△', complexity: 'Extract O(log n)', color: '#ff006e', desc: 'Max/Min heap for priority queues' },
  { name: 'Graph', icon: '◎', complexity: 'BFS/DFS O(V+E)', color: '#00d4aa', desc: 'Vertices + Edges. Directed/Undirected' },
  { name: 'Hash Table', icon: '#', complexity: 'Avg O(1)', color: '#f59e0b', desc: 'Key→Value with hash function. O(1) avg' },
]

const TABS = ['Sorter', 'Data Structures', 'Complexity']

export default function DSAWindow({ theme }) {
  const [tab, setTab] = useState('Sorter')
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', color: '#ddd', fontFamily: theme.fontFamily }}>
      <div style={{ display: 'flex', gap: '2px', padding: '0.8rem 1rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {TABS.map(t => (
          <motion.button key={t} whileHover={{ scale: 1.02 }} onClick={() => setTab(t)}
            style={{ padding: '6px 14px', borderRadius: '8px 8px 0 0', border: 'none', fontSize: '0.72rem', cursor: 'pointer',
              background: tab === t ? 'rgba(255,255,255,0.06)' : 'transparent',
              color: tab === t ? theme.accent : '#666',
              borderBottom: tab === t ? `2px solid ${theme.accent}` : '2px solid transparent',
              fontFamily: "'JetBrains Mono', monospace", transition: 'all 0.2s' }}>
            {t}
          </motion.button>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {tab === 'Sorter' && <SortVisualizer theme={theme} />}
            {tab === 'Data Structures' && (
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
                  DATA STRUCTURES REFERENCE
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.7rem' }}>
                  {dsaConcepts.map((ds, i) => (
                    <motion.div key={ds.name} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.03, borderColor: `${ds.color}60` }}
                      style={{ padding: '1rem', borderRadius: '10px', background: `${ds.color}08`, border: `1px solid ${ds.color}20`, transition: 'all 0.2s' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '1.2rem', color: ds.color }}>{ds.icon}</span>
                        <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.72rem', color: ds.color, fontWeight: 700 }}>{ds.name}</span>
                      </div>
                      <div style={{ fontSize: '0.65rem', color: '#aaa', marginBottom: '0.3rem', fontFamily: "'JetBrains Mono', monospace" }}>{ds.complexity}</div>
                      <div style={{ fontSize: '0.68rem', color: '#666', lineHeight: 1.5 }}>{ds.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'Complexity' && (
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
                  BIG-O COMPLEXITY GUIDE
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace" }}>
                    <thead>
                      <tr style={{ background: `${theme.accent}10`, borderBottom: `1px solid ${theme.accent}30` }}>
                        {['Notation', 'Name', 'Example', 'Rating'].map(h => (
                          <th key={h} style={{ padding: '7px 10px', color: theme.accent, textAlign: 'left', fontWeight: 500 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['O(1)', 'Constant', 'Hash table lookup', '#27c93f', '🏆 Perfect'],
                        ['O(log n)', 'Logarithmic', 'Binary search', '#00d4aa', '✅ Excellent'],
                        ['O(n)', 'Linear', 'Linear search', '#0078d4', '👍 Good'],
                        ['O(n log n)', 'Linearithmic', 'Merge sort', '#6366f1', '⚠️ OK'],
                        ['O(n²)', 'Quadratic', 'Bubble sort', '#ffbd2e', '⚠️ Avoid'],
                        ['O(2ⁿ)', 'Exponential', 'Subset generation', '#e95420', '🚫 Bad'],
                        ['O(n!)', 'Factorial', 'Permutations', '#ff5555', '💀 Terrible'],
                      ].map(([n, name, ex, c, r], i) => (
                        <motion.tr key={n} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                          <td style={{ padding: '6px 10px', color: c, fontWeight: 700 }}>{n}</td>
                          <td style={{ padding: '6px 10px', color: '#aaa' }}>{name}</td>
                          <td style={{ padding: '6px 10px', color: '#666' }}>{ex}</td>
                          <td style={{ padding: '6px 10px', color: c }}>{r}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
