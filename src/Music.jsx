import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { songFile } from './song.js'

// Background song: no player on the page, only a small play/pause button.
const Music = forwardRef(function Music({ visible }, ref) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)

  function play() {
    if (!audio.current) return
    audio.current.volume = 0.55
    audio.current.play().catch(() => {})
  }

  useImperativeHandle(ref, () => ({ play }))

  if (!songFile) return null
  return (
    <>
      <audio
        ref={audio}
        src={songFile}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {visible && (
        <button
          className={`music-toggle ${playing ? 'is-playing' : ''}`}
          onClick={() => (playing ? audio.current.pause() : play())}
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          <i /><i /><i /><i />
        </button>
      )}
    </>
  )
})

export default Music
