import { useEffect, useRef, useState } from 'react'
import Gift from './Gift.jsx'
import HerPage from './HerPage.jsx'
import Music from './Music.jsx'

const HASH = '#raniya'
const UNWRAP_MS = 1900 // matches the unwrap animation in styles.css
const fromHash = () => (window.location.hash === HASH ? 'open' : 'wrapped')

export default function App() {
  const [stage, setStage] = useState(fromHash) // wrapped, opening, open
  const music = useRef(null)

  useEffect(() => {
    const sync = () => {
      setStage(fromHash())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('locked', stage !== 'open')
    if (stage !== 'opening') return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => {
      window.location.hash = HASH
    }, still ? 0 : UNWRAP_MS)
    return () => clearTimeout(timer)
  }, [stage])

  function accept() {
    music.current?.play()
    setStage('opening')
  }

  return (
    <>
      {stage !== 'wrapped' && <HerPage ready={stage === 'open'} />}
      {stage !== 'open' && <Gift opening={stage === 'opening'} onAccept={accept} />}
      {/* Stays mounted so the song never restarts. */}
      <Music ref={music} visible={stage === 'open'} />
    </>
  )
}
