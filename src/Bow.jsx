// Satin bow. Colours come from --bow, --bow-dark and --bow-light in the CSS.
export default function Bow({ className = '' }) {
  return (
    <svg className={`bow ${className}`} viewBox="0 0 400 270" aria-hidden="true">
      <path fill="var(--bow)" d="M192 112C168 160 128 206 84 236l34 2 12 30c42-38 72-92 82-146Z" />
      <path fill="var(--bow)" d="M208 112c24 48 64 94 108 124l-34 2-12 30c-42-38-72-92-82-146Z" />
      <g id="loop">
        <path fill="var(--bow)" d="M200 106C160 44 84 4 38 20 2 33 2 92 14 130c12 36 54 44 92 32 38-11 72-32 94-56Z" />
        <path fill="var(--bow-dark)" d="M182 108C142 76 88 62 58 74c-20 9-18 42-6 56 18 20 82 8 130-22Z" />
        <path fill="var(--bow-light)" d="M176 88C138 46 82 20 46 30c36-2 86 24 130 58Z" />
      </g>
      <use href="#loop" transform="matrix(-1 0 0 1 400 0)" />
      <rect fill="var(--bow)" x="172" y="78" width="56" height="60" rx="15" />
      <path fill="var(--bow-dark)" d="M186 84c-5 16-5 32 0 48 1-16 1-32 0-48ZM213 84c5 16 5 32 0 48-1-16-1-32 0-48Z" />
    </svg>
  )
}
