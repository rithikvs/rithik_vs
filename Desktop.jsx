import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WindowFrame from './WindowFrame'
import AboutWindow from '../windows/AboutWindow'
import ProjectsWindow from '../windows/ProjectsWindow'
import SkillsWindow from '../windows/SkillsWindow'
import ContactWindow from '../windows/ContactWindow'
import TerminalWindow from '../windows/TerminalWindow'
import OSWindow from '../windows/OSWindow'
import DBMSWindow from '../windows/DBMSWindow'
import DSAWindow from '../windows/DSAWindow'
import NetworkWindow from '../windows/NetworkWindow'

const OS_THEMES = {
  windows: {
    taskbarBg: 'rgba(15,15,20,0.85)',
    accent: '#0078d4',
    wallpaper: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a3e 40%, #0f2040 70%, #1a1a2e 100%)',
    wallpaperExtra: `radial-gradient(ellipse at 20% 80%, rgba(0,120,212,0.3) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(0,80,160,0.2) 0%, transparent 50%)`,
    fontFamily: "'Space Grotesk', sans-serif",
    taskbarPos: 'bottom',
    startLabel: '⊞',
    name: 'Windows 11',
  },
  ubuntu: {
    taskbarBg: 'rgba(20,5,15,0.9)',
    accent: '#e95420',
    wallpaper: 'linear-gradient(135deg, #1a0510 0%, #300a24 50%, #1a0018 100%)',
    wallpaperExtra: `radial-gradient(ellipse at 50% 50%, rgba(233,84,32,0.2) 0%, transparent 60%)`,
    fontFamily: "'Space Grotesk', sans-serif",
    taskbarPos: 'left',
    startLabel: '◉',
    name: 'Ubuntu 24.04',
  },
  linux: {
    taskbarBg: 'rgba(0,0,0,0.95)',
    accent: '#00d4aa',
    wallpaper: 'linear-gradient(135deg, #000a08 0%, #0d1117 50%, #001a14 100%)',
    wallpaperExtra: `radial-gradient(ellipse at 80% 80%, rgba(0,212,170,0.15) 0%, transparent 50%)`,
    fontFamily: "'JetBrains Mono', monospace",
    taskbarPos: 'top',
    startLabel: '$',
    name: 'Arch Linux',
  },
}

const APP_ICONS = [
  { id: 'about', label: 'About Me', emoji: '👤', component: AboutWindow },
  { id: 'projects', label: 'Projects', emoji: '🚀', component: ProjectsWindow },
  { id: 'skills', label: 'Skills', emoji: '⚡', component: SkillsWindow },
  { id: 'contact', label: 'Contact', emoji: '📡', component: ContactWindow },
  { id: 'terminal', label: 'Terminal', emoji: '💻', component: TerminalWindow },
  { id: 'os', label: 'OS Concepts', emoji: '🖥️', component: OSWindow },
  { id: 'dbms', label: 'DBMS Lab', emoji: '🗄️', component: DBMSWindow },
  { id: 'dsa', label: 'DSA Arena', emoji: '🧮', component: DSAWindow },
  { id: 'network', label: 'CN Visualizer', emoji: '🌐', component: NetworkWindow },
]

function FloatingParticles({ accent }) {
  const particles = Array.from({ length: 20 }, (_, i) => i)
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map(i => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            borderRadius: '50%',
            background: accent,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.4 + 0.1,
          }}
          animate={{
            y: [0, -30 - Math.random() * 50, 0],
            x: [0, (Math.random() - 0.5) * 30, 0],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 4, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

function Clock({ accent }) {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <div style={{ textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', color: accent }}>
      <div>{time.toLocaleTimeString()}</div>
      <div style={{ color: '#888', fontSize: '0.65rem' }}>{time.toLocaleDateString()}</div>
    </div>
  )
}

export default function Desktop({ os, onReset }) {
  const theme = OS_THEMES[os]
  const [openWindows, setOpenWindows] = useState([])
  const [activeWindow, setActiveWindow] = useState(null)
  const [showStartMenu, setShowStartMenu] = useState(false)
  const [zCounter, setZCounter] = useState(100)

  const openApp = (app) => {
    const existing = openWindows.find(w => w.id === app.id)
    if (existing) { setActiveWindow(app.id); return }
    const z = zCounter + 1
    setZCounter(z)
    setOpenWindows(prev => [...prev, {
      ...app,
      x: 80 + Math.random() * 100,
      y: 60 + Math.random() * 60,
      z,
      minimized: false,
    }])
    setActiveWindow(app.id)
    setShowStartMenu(false)
  }

  const closeWindow = (id) => {
    setOpenWindows(prev => prev.filter(w => w.id !== id))
    if (activeWindow === id) setActiveWindow(null)
  }

  const focusWindow = (id) => {
    const z = zCounter + 1
    setZCounter(z)
    setOpenWindows(prev => prev.map(w => w.id === id ? { ...w, z, minimized: false } : w))
    setActiveWindow(id)
  }

  const minimizeWindow = (id) => {
    setOpenWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: true } : w))
    if (activeWindow === id) setActiveWindow(null)
  }

  const isVertical = theme.taskbarPos === 'left'
  const isTop = theme.taskbarPos === 'top'

  return (
    <div style={{
      width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden',
      background: theme.wallpaper, fontFamily: theme.fontFamily,
    }}>
      {/* Wallpaper overlay */}
      <div style={{ position: 'absolute', inset: 0, background: theme.wallpaperExtra }} />

      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      <FloatingParticles accent={theme.accent} />

      {/* Desktop Icons (for non-left taskbar) */}
      {theme.taskbarPos !== 'left' && (
        <div style={{
          position: 'absolute',
          top: isTop ? 60 : 20,
          left: 20,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 80px)',
          gap: '8px',
          zIndex: 5,
        }}>
          {APP_ICONS.map((app, i) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onDoubleClick={() => openApp(app)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '4px', padding: '8px 4px', borderRadius: '8px', cursor: 'pointer',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(10px)',
                transition: 'background 0.2s',
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>{app.emoji}</span>
              <span style={{ fontSize: '0.6rem', color: '#ccc', textAlign: 'center', lineHeight: 1.2 }}>{app.label}</span>
            </motion.div>
          ))}
        </div>
      )}

      {/* Windows */}
      <AnimatePresence>
        {openWindows.filter(w => !w.minimized).map(win => {
          const WinComp = win.component
          return (
            <WindowFrame
              key={win.id}
              win={win}
              theme={theme}
              isActive={activeWindow === win.id}
              onFocus={() => focusWindow(win.id)}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => minimizeWindow(win.id)}
            >
              <WinComp theme={theme} />
            </WindowFrame>
          )
        })}
      </AnimatePresence>

      {/* TASKBAR */}
      {/* Windows: bottom taskbar */}
      {theme.taskbarPos === 'bottom' && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '48px',
          background: theme.taskbarBg, backdropFilter: 'blur(20px)',
          borderTop: `1px solid rgba(255,255,255,0.08)`,
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '0 8px', zIndex: 1000,
        }}>
          {/* Start */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowStartMenu(s => !s)}
            style={{
              width: 40, height: 36, border: 'none', borderRadius: 6,
              background: showStartMenu ? `${theme.accent}30` : 'transparent',
              color: theme.accent, fontSize: '1.2rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            {theme.startLabel}
          </motion.button>

          <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.08)', margin: '0 4px' }} />

          {/* Running apps */}
          {openWindows.map(w => (
            <motion.button
              key={w.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => w.minimized ? focusWindow(w.id) : minimizeWindow(w.id)}
              style={{
                height: 36, padding: '0 12px', border: 'none', borderRadius: 6,
                background: activeWindow === w.id ? `${theme.accent}25` : 'rgba(255,255,255,0.06)',
                color: activeWindow === w.id ? theme.accent : '#bbb',
                fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
                borderBottom: activeWindow === w.id ? `2px solid ${theme.accent}` : '2px solid transparent',
              }}
            >
              <span>{w.emoji}</span> {w.label}
            </motion.button>
          ))}

          <div style={{ flex: 1 }} />
          <Clock accent={theme.accent} />
          <div style={{ width: 8 }} />
          <motion.button whileHover={{ scale: 1.05 }} onClick={onReset} style={{ padding: '4px 10px', border: `1px solid rgba(255,255,255,0.1)`, borderRadius: 6, background: 'transparent', color: '#888', fontSize: '0.65rem', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>REBOOT</motion.button>
        </div>
      )}

      {/* Ubuntu: left dock */}
      {theme.taskbarPos === 'left' && (
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '56px',
          background: theme.taskbarBg, backdropFilter: 'blur(20px)',
          borderRight: `1px solid rgba(255,255,255,0.05)`,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: '12px 0', gap: '4px', zIndex: 1000,
        }}>
          <motion.button whileHover={{ scale: 1.15 }} onClick={() => setShowStartMenu(s => !s)}
            style={{ width: 40, height: 40, borderRadius: 10, border: 'none', background: theme.accent, color: '#fff', fontSize: '1rem', cursor: 'pointer', marginBottom: '8px', boxShadow: `0 0 15px ${theme.accent}60` }}>
            ◉
          </motion.button>
          <div style={{ width: 28, height: 1, background: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />
          {APP_ICONS.map(app => (
            <motion.button key={app.id} whileHover={{ x: 4, scale: 1.1 }} onClick={() => openApp(app)}
              title={app.label}
              style={{
                width: 40, height: 40, borderRadius: 10, border: 'none',
                background: openWindows.find(w=>w.id===app.id) ? `${theme.accent}25` : 'rgba(255,255,255,0.06)',
                fontSize: '1.2rem', cursor: 'pointer',
                boxShadow: openWindows.find(w=>w.id===app.id) ? `0 0 10px ${theme.accent}40` : 'none',
              }}>
              {app.emoji}
            </motion.button>
          ))}
          <div style={{ flex: 1 }} />
          <motion.button whileHover={{ scale: 1.1 }} onClick={onReset} style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: '#666', fontSize: '0.6rem', cursor: 'pointer' }}>⏻</motion.button>
        </div>
      )}

      {/* Linux: top bar */}
      {theme.taskbarPos === 'top' && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '28px',
          background: 'rgba(0,0,0,0.97)', borderBottom: `1px solid ${theme.accent}30`,
          display: 'flex', alignItems: 'center', padding: '0 12px', gap: '16px',
          zIndex: 1000, fontFamily: "'JetBrains Mono', monospace",
        }}>
          <span style={{ color: theme.accent, fontSize: '0.7rem', fontWeight: 700 }}>arch</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['System', 'Apps', 'Tools'].map(m => (
              <motion.button key={m} whileHover={{ color: theme.accent }}
                onClick={() => m === 'Apps' && setShowStartMenu(s => !s)}
                style={{ background: 'none', border: 'none', color: '#888', fontSize: '0.7rem', cursor: 'pointer' }}>
                {m}
              </motion.button>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: '12px' }}>
            {openWindows.map(w => (
              <motion.button key={w.id} whileHover={{ color: theme.accent }} onClick={() => focusWindow(w.id)}
                style={{ background: 'none', border: 'none', color: activeWindow === w.id ? theme.accent : '#666', fontSize: '0.65rem', cursor: 'pointer' }}>
                [{w.label}]
              </motion.button>
            ))}
          </div>
          <div style={{ width: 1, height: 16, background: '#333' }} />
          <Clock accent={theme.accent} />
          <motion.button whileHover={{ color: '#ff5555' }} onClick={onReset} style={{ background: 'none', border: 'none', color: '#555', fontSize: '0.65rem', cursor: 'pointer' }}>logout</motion.button>
        </div>
      )}

      {/* Start/App Menu */}
      <AnimatePresence>
        {showStartMenu && (
          <motion.div
            initial={{ opacity: 0, y: theme.taskbarPos === 'bottom' ? 20 : -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: theme.taskbarPos === 'bottom' ? 20 : -20, scale: 0.95 }}
            style={{
              position: 'absolute',
              bottom: theme.taskbarPos === 'bottom' ? 56 : 'auto',
              top: theme.taskbarPos === 'top' ? 32 : 'auto',
              left: theme.taskbarPos === 'left' ? 60 : 16,
              width: 320,
              background: 'rgba(10,10,15,0.97)',
              border: `1px solid ${theme.accent}30`,
              borderRadius: 16,
              backdropFilter: 'blur(30px)',
              padding: '16px',
              zIndex: 2000,
              boxShadow: `0 20px 60px rgba(0,0,0,0.8), 0 0 40px ${theme.accent}15`,
            }}
          >
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', letterSpacing: '0.3em', color: theme.accent, marginBottom: '12px' }}>
              ALL APPLICATIONS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {APP_ICONS.map(app => (
                <motion.div
                  key={app.id}
                  whileHover={{ scale: 1.05, background: `${theme.accent}15` }}
                  onClick={() => openApp(app)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                    padding: '10px 6px', borderRadius: '10px', cursor: 'pointer',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{app.emoji}</span>
                  <span style={{ fontSize: '0.6rem', color: '#bbb', textAlign: 'center' }}>{app.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome message */}
      <AnimatePresence>
        {openWindows.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center', pointerEvents: 'none',
              zIndex: 4,
            }}
          >
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.7rem', letterSpacing: '0.4em', color: theme.accent, marginBottom: '0.5rem' }}
            >
              {theme.name.toUpperCase()}
            </motion.div>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 4vw, 3rem)', fontWeight: 900, color: '#fff', opacity: 0.15 }}>
              DOUBLE-CLICK TO OPEN
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
