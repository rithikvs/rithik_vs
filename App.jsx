import { useState } from 'react'
import OSSelector from './components/OSSelector'
import Desktop from './components/Desktop'
import './App.css'

function App() {
  const [selectedOS, setSelectedOS] = useState(null)
  return (
    <div className="app">
      {!selectedOS ? (
        <OSSelector onSelect={setSelectedOS} />
      ) : (
        <Desktop os={selectedOS} onReset={() => setSelectedOS(null)} />
      )}
    </div>
  )
}
export default App
