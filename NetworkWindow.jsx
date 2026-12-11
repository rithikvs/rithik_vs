import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const OSI_LAYERS = [
  { num: 7, name: 'Application', color: '#ff006e', protocols: 'HTTP, FTP, DNS, SMTP', desc: 'User-facing protocols and services', pdu: 'Data' },
  { num: 6, name: 'Presentation', color: '#e95420', protocols: 'SSL/TLS, JPEG, ASCII', desc: 'Data encoding, encryption, compression', pdu: 'Data' },
  { num: 5, name: 'Session', color: '#ffbd2e', protocols: 'NetBIOS, RPC, SIP', desc: 'Session establishment and management', pdu: 'Data' },
  { num: 4, name: 'Transport', color: '#6366f1', protocols: 'TCP, UDP, SCTP', desc: 'End-to-end communication, reliability', pdu: 'Segment' },
  { num: 3, name: 'Network', color: '#0078d4', protocols: 'IP, ICMP, OSPF, BGP', desc: 'Routing, logical addressing (IP)', pdu: 'Packet' },
  { num: 2, name: 'Data Link', color: '#27c93f', protocols: 'Ethernet, Wi-Fi, ARP', desc: 'MAC addressing, error detection', pdu: 'Frame' },
  { num: 1, name: 'Physical', color: '#00d4aa', protocols: 'DSL, Coax, Fiber, USB', desc: 'Bits over physical medium', pdu: 'Bits' },
]

function PacketAnimator({ theme }) {
  const [packets, setPackets] = useState([])
  const [activeLayer, setActiveLayer] = useState(null)
  const [sending, setSending] = useState(false)

  const sendPacket = async () => {
    setSending(true)
    setPackets([])
    for (let i = 7; i >= 1; i--) {
      setActiveLayer(i)
      const pid = Date.now()
      setPackets(prev => [...prev, { id: pid, layer: i, color: OSI_LAYERS[7-i].color }])
      await new Promise(r => setTimeout(r, 500))
    }
    await new Promise(r => setTimeout(r, 800))
    for (let i = 1; i <= 7; i++) {
      setActiveLayer(i)
      await new Promise(r => setTimeout(r, 400))
    }
    setActiveLayer(null)
    setSending(false)
  }

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {/* OSI Stack */}
      <div style={{ flex: '1', minWidth: '260px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {OSI_LAYERS.map(layer => (
            <motion.div key={layer.num}
              animate={{
                background: activeLayer === layer.num ? `${layer.color}30` : `${layer.color}08`,
                borderColor: activeLayer === layer.num ? layer.color : `${layer.color}20`,
                scale: activeLayer === layer.num ? 1.01 : 1,
              }}
              onClick={() => setActiveLayer(activeLayer === layer.num ? null : layer.num)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '6px 10px', borderRadius: '6px', cursor: 'pointer',
                border: `1px solid ${layer.color}20`, transition: 'all 0.2s',
              }}>
              <div style={{ width: 20, height: 20, borderRadius: '4px', background: layer.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#000', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", flexShrink: 0 }}>
                {layer.num}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.75rem', color: activeLayer === layer.num ? layer.color : '#ccc', fontWeight: 600, transition: 'color 0.2s' }}>{layer.name}</span>
                  <span style={{ fontSize: '0.6rem', color: '#555', fontFamily: "'JetBrains Mono', monospace" }}>{layer.pdu}</span>
                </div>
                <AnimatePresence>
                  {activeLayer === layer.num && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <div style={{ fontSize: '0.65rem', color: '#888', marginTop: '2px' }}>{layer.desc}</div>
                      <div style={{ fontSize: '0.6rem', color: layer.color + '90', marginTop: '2px', fontFamily: "'JetBrains Mono', monospace" }}>{layer.protocols}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={sendPacket} disabled={sending}
          style={{ marginTop: '0.8rem', width: '100%', padding: '8px', borderRadius: '8px', border: 'none',
            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}cc)`,
            color: '#fff', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 700,
            opacity: sending ? 0.6 : 1, fontFamily: "'JetBrains Mono', monospace",
            boxShadow: `0 0 15px ${theme.accent}40` }}>
          {sending ? '📦 Transmitting...' : '📡 SEND PACKET'}
        </motion.button>
      </div>
    </div>
  )
}

const routingAlgos = [
  {
    name: "Dijkstra's Algorithm",
    complexity: 'O((V+E) log V)',
    type: 'Link State',
    desc: 'Greedy shortest path. Expands minimum-cost node. Used in OSPF.',
    pros: ['Optimal shortest path', 'Works for weighted graphs'],
    cons: ["Doesn't handle negative weights", 'High memory usage'],
    color: '#0078d4',
  },
  {
    name: 'Bellman-Ford',
    complexity: 'O(VE)',
    type: 'Distance Vector',
    desc: 'Dynamic programming approach. Handles negative weights. Used in RIP.',
    pros: ['Handles negative weights', 'Detects negative cycles'],
    cons: ['Slower than Dijkstra', 'Count-to-infinity problem'],
    color: '#27c93f',
  },
]

const tcpConcepts = [
  { label: '3-Way Handshake', steps: ['SYN →', '← SYN-ACK', 'ACK →'], color: '#0078d4' },
  { label: 'Congestion Control', steps: ['Slow Start', 'AIMD', 'Fast Retransmit'], color: '#e95420' },
  { label: 'Flow Control', steps: ['Sliding Window', 'Receiver Buffer', 'Zero Window'], color: '#27c93f' },
]

const TABS = ['OSI Model', 'Routing', 'TCP/IP']

export default function NetworkWindow({ theme }) {
  const [tab, setTab] = useState('OSI Model')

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
            {tab === 'OSI Model' && (
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
                  OSI 7-LAYER MODEL — CLICK TO EXPAND
                </div>
                <PacketAnimator theme={theme} />
              </div>
            )}

            {tab === 'Routing' && (
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
                  ROUTING ALGORITHMS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {routingAlgos.map((algo, i) => (
                    <motion.div key={algo.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                      style={{ padding: '1.2rem', borderRadius: '12px', background: `${algo.color}08`, border: `1px solid ${algo.color}25` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '4px' }}>
                        <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', color: algo.color }}>{algo.name}</div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <span style={{ padding: '2px 8px', borderRadius: '4px', background: `${algo.color}20`, color: algo.color, fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace" }}>{algo.complexity}</span>
                          <span style={{ padding: '2px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', color: '#888', fontSize: '0.62px', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.62rem' }}>{algo.type}</span>
                        </div>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#999', marginBottom: '0.8rem', lineHeight: 1.6 }}>{algo.desc}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                        <div>
                          <div style={{ fontSize: '0.65rem', color: '#27c93f', marginBottom: '0.3rem' }}>✅ Pros</div>
                          {algo.pros.map(p => <div key={p} style={{ fontSize: '0.68rem', color: '#888', marginBottom: '2px' }}>• {p}</div>)}
                        </div>
                        <div>
                          <div style={{ fontSize: '0.65rem', color: '#ff5555', marginBottom: '0.3rem' }}>❌ Cons</div>
                          {algo.cons.map(c => <div key={c} style={{ fontSize: '0.68rem', color: '#888', marginBottom: '2px' }}>• {c}</div>)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'TCP/IP' && (
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: theme.accent, letterSpacing: '0.3em', marginBottom: '1rem' }}>
                  TCP/IP CONCEPTS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {tcpConcepts.map((c, i) => (
                    <motion.div key={c.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      style={{ padding: '1rem', borderRadius: '10px', background: `${c.color}08`, border: `1px solid ${c.color}20` }}>
                      <div style={{ color: c.color, fontFamily: "'Orbitron', sans-serif", fontSize: '0.75rem', marginBottom: '0.8rem' }}>{c.label}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        {c.steps.map((step, si) => (
                          <>
                            <motion.div key={step}
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.1 + si * 0.1 }}
                              style={{ padding: '4px 12px', borderRadius: '6px', background: `${c.color}20`, color: c.color, fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", border: `1px solid ${c.color}40` }}>
                              {step}
                            </motion.div>
                            {si < c.steps.length - 1 && <span style={{ color: '#444', fontSize: '0.8rem' }}>→</span>}
                          </>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* IP Addressing */}
                <div style={{ marginTop: '1.2rem', padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ color: theme.accent, fontFamily: "'Orbitron', sans-serif", fontSize: '0.7rem', marginBottom: '0.8rem' }}>IP ADDRESS CLASSES</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.68rem', fontFamily: "'JetBrains Mono', monospace" }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                        {['Class', 'Range', 'Default Mask', 'Hosts'].map(h => (
                          <th key={h} style={{ padding: '4px 8px', color: '#555', textAlign: 'left', fontWeight: 400 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['A', '1-126', '255.0.0.0', '16M', '#0078d4'],
                        ['B', '128-191', '255.255.0.0', '65K', '#27c93f'],
                        ['C', '192-223', '255.255.255.0', '254', '#e95420'],
                        ['D', '224-239', 'Multicast', '—', '#ffbd2e'],
                      ].map(([cls, range, mask, hosts, c]) => (
                        <tr key={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                          <td style={{ padding: '4px 8px', color: c, fontWeight: 700 }}>{cls}</td>
                          <td style={{ padding: '4px 8px', color: '#aaa' }}>{range}</td>
                          <td style={{ padding: '4px 8px', color: '#888' }}>{mask}</td>
                          <td style={{ padding: '4px 8px', color: '#aaa' }}>{hosts}</td>
                        </tr>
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
