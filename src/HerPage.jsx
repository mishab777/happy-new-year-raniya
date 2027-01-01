import { useEffect, useRef } from 'react'
import Bow from './Bow.jsx'
import { first, from, intro, last, name, quote, scrollCue, verse } from './content.js'

export default function HerPage({ ready }) {
  const title = useRef(null)
  const firstWish = useRef(null)

  useEffect(() => {
    if (ready) title.current.focus({ preventScroll: true })
  }, [ready])

  return (
    <main className="her" inert={!ready}>
      <header className="hero">
        <p className="hero-top">happy <span>new year</span></p>
        <h1 ref={title} tabIndex={-1}>{name}</h1>
        <div className="hero-field">
          <p>{intro}</p>
          <button className="btn cue" onClick={() => firstWish.current.scrollIntoView()}>
            {scrollCue}
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="M10 2v15M3.5 10.5 10 17l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>
      </header>

      <section className="wish" ref={firstWish}>
        <h2>{first.title}</h2>
        <p>{first.text}</p>
      </section>

      <section className="verse">
        <blockquote>
          <p className="arabic" lang="ar" dir="rtl">{verse.arabic}</p>
          <p className="meaning">{verse.meaning}</p>
        </blockquote>
        <div>
          <p>{verse.text}</p>
          <p className="source">{verse.source}</p>
        </div>
      </section>

      <section className="wish wish-last">
        <h2>{last.title}</h2>
        <p>{last.text}</p>
      </section>

      <section className="quote">
        <h2>{quote}</h2>
      </section>

      <footer className="end">
        <Bow />
        <p>Your friend, {from}</p>
      </footer>
    </main>
  )
}
