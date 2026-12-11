# 📚 Development Guide

## Project Architecture

### Component Hierarchy

```
App
├── OSSelector
│   └── OS Selection Screen
└── Desktop
    ├── Desktop Icons (9 apps)
    ├── Taskbar
    │   ├── Start Button
    │   ├── Taskbar Items
    │   └── System Tray
    ├── Start Menu
    └── Windows (Multiple)
        └── WindowFrame
            ├── Title Bar
            ├── Window Content
            └── Window Buttons
                ├── About
                ├── Projects
                ├── Skills
                ├── Contact
                ├── Terminal
                ├── OS
                ├── DBMS
                ├── DSA
                └── Network
```

## File Structure

### Core Components
- `App.jsx` - Main application entry point
- `components/OSSelector.jsx` - OS selection interface
- `components/Desktop.jsx` - Desktop environment manager
- `components/WindowFrame.jsx` - Window wrapper component

### Window Components
Located in `src/windows/`:
- `AboutWindow.jsx` - Profile and introduction
- `ProjectsWindow.jsx` - Portfolio projects
- `SkillsWindow.jsx` - Skills and competencies
- `ContactWindow.jsx` - Contact information
- `TerminalWindow.jsx` - Interactive terminal
- `OSWindow.jsx` - OS concepts
- `DBMSWindow.jsx` - Database concepts
- `DSAWindow.jsx` - Data structures & algorithms
- `NetworkWindow.jsx` - Network concepts

### Styling
Located in `src/styles/`:
- Global styles: `index.css`, `App.css`
- Component styles: Individual CSS files for each component
- No external UI framework - pure CSS + Framer Motion

## State Management

### Global State (App Level)
```javascript
const [selectedOS, setSelectedOS] = useState(null)
```

### Desktop State
```javascript
const [windows, setWindows] = useState({})      // Window positions
const [openApps, setOpenApps] = useState([])     // Open application list
const [focusedWindow, setFocusedWindow] = useState(null) // Active window
const [showStartMenu, setShowStartMenu] = useState(false)
```

### Window-Level States
Each window manages its own state:
- `activeTab` - Current tab in tabbed interfaces
- `selectedItem` - Currently selected item in grids
- `expandedSection` - Expanded content sections
- `formData` - Form input values

## Adding New Features

### Add a New Window Application

**Step 1: Create Window Component**
```javascript
// src/windows/MyWindow.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import '../styles/MyWindow.css'

export default function MyWindow({ theme }) {
  const [activeTab, setActiveTab] = useState('tab1')
  
  return (
    <motion.div className="my-window">
      {/* Your content */}
    </motion.div>
  )
}
```

**Step 2: Add Styling**
```css
/* src/styles/MyWindow.css */
.my-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 20px;
}
```

**Step 3: Register in Desktop.jsx**
```javascript
// In Desktop.jsx, add to APP_ICONS array:
{
  id: 'myapp',
  label: 'My App',
  emoji: '🎯',
  component: MyWindow,
  hotkey: 'M'
}

// Import at top:
import MyWindow from '../windows/MyWindow'
```

### Add New Content to Existing Windows

**Example: Add Project to Projects Window**
```javascript
// src/windows/ProjectsWindow.jsx
const projects = [
  {
    id: 7, // New ID
    title: 'Your Project',
    subject: 'DSA',
    description: 'Project description',
    techs: ['React', 'Node.js'],
    features: ['Feature 1', 'Feature 2'],
    image: '🎯',
  },
  // ... existing projects
]
```

### Customize Colors & Theme

**Change OS Theme Colors**
```javascript
// src/components/Desktop.jsx
const OS_THEMES = {
  windows: {
    accent: '#0078d4', // Change this
    taskbarBg: 'rgba(15,15,20,0.85)',
    // ... other properties
  },
}
```

**Change CSS Variables**
```css
/* src/styles/index.css */
:root {
  --color-windows: #0078d4;
  --color-ubuntu: #e95420;
  --color-linux: #00d4aa;
}
```

## Animation Implementation

### Using Framer Motion

**Basic Animation**
```javascript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

**Hover Animation**
```javascript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

**Stagger Animation**
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}
```

### CSS Animations

**Keyframe Animation**
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.element {
  animation: float 3s ease-in-out infinite;
}
```

**Transition**
```css
.element {
  transition: all 0.3s ease;
}

.element:hover {
  transform: translateY(-5px);
}
```

## Data Management

### Project Data Structure
```javascript
{
  id: number,
  title: string,
  subject: string,
  description: string,
  techs: array,
  features: array,
  image: string (emoji),
}
```

### Skill Data Structure
```javascript
{
  name: string,
  level: number (0-100),
  icon: string (emoji),
}
```

### Window Position Data
```javascript
{
  x: number,
  y: number,
  zIndex: number,
}
```

## Responsive Design

### Breakpoints
```css
/* Desktop */
@media (min-width: 1920px) { }

/* Laptop */
@media (min-width: 1366px) { }

/* Tablet */
@media (min-width: 768px) and (max-width: 1366px) { }

/* Mobile */
@media (max-width: 768px) { }
```

### Flexible Layouts
```css
/* Grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

/* Flexbox */
.flex {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
```

## Performance Optimization

### Code Splitting
```javascript
// Vite automatically splits code into chunks
// Vendors are separated from app code
```

### Lazy Loading (Can Add)
```javascript
import { lazy, Suspense } from 'react'

const MyWindow = lazy(() => import('../windows/MyWindow'))

// In component:
<Suspense fallback={<Loading />}>
  <MyWindow />
</Suspense>
```

### Optimization Tips
1. Use `useCallback` for event handlers
2. Use `useMemo` for expensive calculations
3. Memoize components with `React.memo`
4. Keep animations at 60 FPS
5. Use CSS for animations (GPU accelerated)

## Debugging

### React DevTools
1. Install React DevTools extension
2. Inspect component hierarchy
3. Check props and state
4. Time component renders

### Browser DevTools

**Console**
```javascript
// Check for JavaScript errors
// View console logs
// Test code snippets
```

**Network Tab**
- Monitor network requests
- Check asset loading times
- Verify all resources load

**Performance Tab**
- Record and analyze performance
- Check frame rate
- Identify bottlenecks

## Testing

### Basic Testing Structure
```javascript
// Create test file alongside component
// Example: AboutWindow.test.jsx

import { render, screen } from '@testing-library/react'
import AboutWindow from '../windows/AboutWindow'

test('renders about window', () => {
  render(<AboutWindow theme={{}} />)
  expect(screen.getByText(/introduction/i)).toBeInTheDocument()
})
```

## Accessibility Improvements

### Add ARIA Labels
```jsx
<button aria-label="Close window">✕</button>
```

### Semantic HTML
```jsx
<nav></nav>
<main></main>
<footer></footer>
<article></article>
<section></section>
```

### Focus Management
```javascript
useEffect(() => {
  const closeButton = document.querySelector('.close-btn')
  if (closeButton) closeButton.focus()
}, [windowId])
```

## Git Workflow

### Commit Message Format
```
feat: Add new feature description
fix: Fix bug description
docs: Update documentation
style: CSS/formatting changes
refactor: Code refactoring
```

### Example Workflow
```bash
# Create feature branch
git checkout -b feature/new-window

# Make changes and commit
git add .
git commit -m "feat: Add new window component"

# Push to GitHub
git push origin feature/new-window

# Create Pull Request on GitHub
```

## Environment Variables

### Create .env file
```
VITE_API_URL=https://api.example.com
VITE_GA_ID=UA-XXXXXXXXX-X
```

### Use in Code
```javascript
const apiUrl = import.meta.env.VITE_API_URL
const gaId = import.meta.env.VITE_GA_ID
```

## Build Optimization

### Bundle Analysis
```bash
npm install -D rollup-plugin-visualizer
```

Update `vite.config.js`:
```javascript
import { visualizer } from 'rollup-plugin-visualizer'

export default {
  plugins: [
    visualizer({
      open: true,
    }),
  ],
}
```

## Monitoring & Analytics

### Add Analytics Code
```javascript
// In main.jsx
window.dataLayer = window.dataLayer || []
function gtag(){dataLayer.push(arguments)}
gtag('js', new Date())
gtag('config', 'GA_ID')
```

### Track Events
```javascript
function trackEvent(category, action, label) {
  gtag('event', action, {
    event_category: category,
    event_label: label,
  })
}
```

## Common Patterns

### Conditional Rendering
```jsx
{condition ? <ComponentA /> : <ComponentB />}
{isLoading && <Spinner />}
{items.length > 0 ? <List items={items} /> : <Empty />}
```

### List Rendering
```jsx
{items.map((item, index) => (
  <Item key={item.id} item={item} index={index} />
))}
```

### Event Handling
```jsx
const handleClick = (e) => {
  e.preventDefault()
  // Handle click
}

<button onClick={handleClick}>Click</button>
```

### Form Handling
```jsx
const [formData, setFormData] = useState({ name: '', email: '' })

const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
}

const handleSubmit = (e) => {
  e.preventDefault()
  // Submit form
}
```

---

**Happy coding! 🚀**
