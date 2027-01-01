import Bow from './Bow.jsx'
import { from, gift, name } from './content.js'

// The whole screen is a wrapped present. Accepting it drops the ribbon, then the paper.
export default function Gift({ opening, onAccept }) {
  return (
    <div className={`gift ${opening ? 'is-opening' : ''}`} inert={opening}>
      <div className="paper" />
      <div className="ribbon ribbon-across" />
      <div className="ribbon ribbon-down" />
      <main className="tie">
        <Bow />
        <div className="tag">
          <h1>For {name}</h1>
          <p>{gift.line}</p>
          <button className="btn" onClick={onAccept}>{gift.button}</button>
          <p className="tag-from">From {from}</p>
        </div>
      </main>
    </div>
  )
}
