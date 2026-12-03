import { useEffect, useRef, useState } from 'react'
import { person } from '../data/siteData'
import clickSound from '../assets/rizz-sound-effect.mp3'
import wrongCodeSound from '../assets/faa.mp3'
import yaySound from '../assets/kids-saying-yay-sound-effect_3.mp3'
import './LockScreen.css'

const HINTS = [
  `Psst... it is a little date you already know. Think ${person.birthday}.`,
  'Tiny clue: the year you made your grand entrance!',
  'You know this one, birthday girl. No pretending now!',
]
const FLOATIES = ['\u2661', '\u2726', '\u{1F338}', '\u{1F48C}', '\u{1F9F8}', '\u{1F380}', '\u2661', '\u2728', '\u{1F497}', '\u{1F33C}', '\u{1F495}', '\u{1F4AE}']
const FLOWERS = ['\u{1F338}', '\u{1F33C}', '\u{1F339}', '\u2728', '\u{1F49D}', '\u{1F380}']

const playSound = (source, volume = 0.8) => {
  const sound = new Audio(source)
  sound.volume = volume
  sound.play().catch(() => {})
}

export default function LockScreen({ onUnlock }) {
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('A tiny birthday secret is waiting inside...')
  const [shake, setShake] = useState(false)
  const [phase, setPhase] = useState('locked')
  const [sparkles, setSparkles] = useState([])
  const [flowerBurst, setFlowerBurst] = useState([])
  const timer = useRef(null)
  const attemptCount = useRef(0)

  const submit = (value) => {
    if (phase !== 'locked' || value.length !== 4) return
    if (value === '2004') {
      playSound(yaySound, 0.9)
      setPhase('closing')
      window.setTimeout(() => {
        setPhase('celebrate')
        window.setTimeout(onUnlock, 2650)
      }, 680)
      return
    }
    playSound(wrongCodeSound, 0.9)
    attemptCount.current += 1
    setMessage(HINTS[Math.min(attemptCount.current - 1, HINTS.length - 1)])
    setShake(true)
    setCode('')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setShake(false), 650)
  }

  const addDigit = (digit) => {
    setCode((value) => {
      const next = value.length < 4 ? value + digit : value
      if (next.length === 4) window.setTimeout(() => submit(next), 180)
      return next
    })
  }

  useEffect(() => {
    const handleKey = (event) => {
      if (/^\d$/.test(event.key)) addDigit(event.key)
      if (event.key === 'Backspace') setCode((value) => value.slice(0, -1))
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      window.clearTimeout(timer.current)
    }
  })

  const press = (digit) => {
    if (digit === '\u232b') {
      setCode((value) => value.slice(0, -1))
      return
    }
    addDigit(digit)
  }

  const makeSparkle = (event) => {
    playSound(clickSound, 0.3)
    const bounds = event.currentTarget.getBoundingClientRect()
    const id = Date.now() + Math.random()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    setSparkles((items) => [...items, { id, x, y }])
    const burst = Array.from({ length: 28 }, (_, index) => {
      const angle = (Math.PI * 2 * index) / 28 + Math.random() * 0.3
      const distance = 80 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.38
      return {
        id: `${id}-${index}`,
        x,
        y,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 30,
        flower: FLOWERS[Math.floor(Math.random() * FLOWERS.length)],
        delay: Math.random() * 120,
      }
    })
    setFlowerBurst((items) => [...items, ...burst])
    window.setTimeout(() => {
      setSparkles((items) => items.filter((item) => item.id !== id))
      setFlowerBurst((items) => items.filter((item) => !String(item.id).startsWith(`${id}-`)))
    }, 1450)
  }

  if (phase === 'celebrate') {
    return (
      <main className="lock-screen lock-screen--celebrate" aria-live="polite">
        <div className="celebrate-message">
          <span className="celebrate-kicker">Well, look at you...</span>
          <h1>Yay, you did it!</h1>
          <p>We knew that birthday brain would come through <span>{'\u{1F609}'}</span></p>
        </div>
      </main>
    )
  }

  return (
    <main className={`lock-screen ${phase === 'closing' ? 'lock-screen--closing' : ''}`} onPointerDown={makeSparkle}>
      <div className="lock-grain" aria-hidden="true" />
      <div className="lock-floaties" aria-hidden="true">
        {FLOATIES.map((item, index) => <span key={index} style={{ '--i': index }}>{item}</span>)}
      </div>
      {sparkles.map((spark) => <span key={spark.id} className="touch-sparkle" style={{ left: spark.x, top: spark.y }}>{'\u2726'}</span>)}
      {flowerBurst.map((flower) => <span key={flower.id} className="flower-burst" style={{ left: flower.x, top: flower.y, '--dx': `${flower.dx}px`, '--dy': `${flower.dy}px`, '--delay': `${flower.delay}ms` }}>{flower.flower}</span>)}

      <section className={`lock-card ${shake ? 'is-shaking' : ''} ${phase === 'closing' ? 'is-closing' : ''}`} aria-labelledby="lock-title">
        <div className="lock-sticker" aria-hidden="true">{'\u{1F512}'}</div>
        <p className="lock-eyebrow">A little something for</p>
        <h1 id="lock-title">{person.shortName}<span>{'\u2661'}</span></h1>
        <p className="lock-subtitle">Your birthday memories are being shy...</p>
        <p className="lock-tease">Four digits, birthday girl.<br />It starts with a 2&hellip; and ends with a 4 <span aria-label="winking face">{'\u{1F609}'}</span></p>
        <div className="lock-rule"><span>{'\u273f'}</span><i /><span>{'\u273f'}</span></div>
        <p className="lock-prompt">Tap in the secret four-digit code</p>

        <div className="code-dots" aria-label={`${code.length} of 4 digits entered`}>
          {[0, 1, 2, 3].map((index) => <span key={index} className={index < code.length ? 'filled' : ''}>{index < code.length ? '\u2665' : '\u00b7'}</span>)}
        </div>

        <div className="lock-keypad" aria-label="Passcode keypad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '\u232b', '0', '\u2661'].map((digit) => (
            <button key={digit} type="button" onClick={() => digit === '\u2661' ? code.length === 4 && submit(code) : press(digit)} aria-label={digit === '\u232b' ? 'Delete last digit' : digit === '\u2661' ? 'Unlock' : digit}>{digit}</button>
          ))}
        </div>
        <p className="lock-message" aria-live="polite">{message}</p>
        <p className="lock-footnote">No peeking at the source code, missy <span>{'\u{1F440}'}</span></p>
      </section>
    </main>
  )
}
