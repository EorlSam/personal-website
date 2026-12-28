import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import moon from '../assets/moon.avif'
import sigil from '../assets/enochian-sigil-of-protection.avif'
import './Orrery.css'

function CelestialDial() {
  return (
    <svg className="dial" viewBox="-300 -300 600 600" fill="none" stroke="currentColor" aria-hidden="true">
      <defs>
        <g id="glint" fill="currentColor" stroke="none">
          <path d="M0-24 2-2 17 0 2 2 0 24-2 2-17 0-2-2Z" />
          <path d="m-8-8 8 6 8-6-6 8 6 8-8-6-8 6 6-8Z" />
        </g>
      </defs>
      <g strokeWidth=".8">
        <circle r="228" opacity=".56" />
        <circle r="215" opacity=".44" strokeDasharray="1 6" strokeLinecap="round" />
        <circle r="198" opacity=".65" />
        <circle r="193" opacity=".3" />
        <path opacity=".5" d="M-266 0H-190 M190 0H266 M0-272V-190 M0 190V272" />
        <ellipse rx="293" ry="110" transform="rotate(-32)" opacity=".55" />
        <ellipse rx="278" ry="131" transform="rotate(43)" opacity=".3" />
        {Array.from({ length: 72 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 5})`}
            d={i % 6 === 0 ? 'M0-198v12' : 'M0-198v5'}
            opacity={i % 6 === 0 ? '.95' : '.55'}
          />
        ))}
      </g>
      <g fill="currentColor" stroke="none">
        <circle cx="-195" cy="-118" r="3" />
        <circle cx="199" cy="111" r="3.5" />
        <circle cx="95" cy="-207" r="2" />
        <circle cx="-88" cy="210" r="2" />
        <circle cx="-254" cy="149" r="3" />
        <circle cx="239" cy="-153" r="5" />
      </g>
      <circle cx="239" cy="-153" r="10" strokeWidth=".8" />
      <circle cx="-254" cy="149" r="7" strokeWidth=".8" />
      <use href="#glint" y="-228" />
      <use href="#glint" transform="translate(0 228) scale(.7)" />
      <use href="#glint" transform="translate(-228 0) scale(.6)" />
      <use href="#glint" transform="translate(228 0) scale(.6)" />
      <use href="#glint" transform="translate(-155 -167) scale(.38)" />
      <use href="#glint" transform="translate(155 167) scale(.38)" />
      <use href="#glint" transform="translate(276 50) scale(.55)" />
      <use href="#glint" transform="translate(-210 188) scale(.45)" />
    </svg>
  )
}

export default function Orrery() {
  const [revealed, setRevealed] = useState(false)
  const seal = useRef(null)
  const { scrollY } = useScroll()
  const angle = useTransform(scrollY, [0, 1200], [0, 160])
  const rotation = useSpring(angle, { stiffness: 85, damping: 22 })
  useMotionValueEvent(rotation, 'change', degrees => {
    seal.current.style.transform = `rotate(${degrees}deg)`
  })

  return (
    <button
      type="button"
      className={revealed ? 'orrery revealed' : 'orrery'}
      onClick={() => setRevealed(!revealed)}
      aria-label={revealed ? 'Show the moon' : 'Reveal the sigil of protection'}
    >
      <CelestialDial />
      <span className="seal" ref={seal}>
        <img src={sigil} width="720" height="720" fetchPriority="high" alt="" />
      </span>
      <img className="moon" src={moon} width="672" height="672" alt="" />
      <span className="orrery-label">{revealed ? 'Show moon' : 'Reveal sigil'}</span>
    </button>
  )
}
