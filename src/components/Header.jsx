import { useEffect, useRef, useState } from 'react'
import coast from '../assets/coast.mp3'
import { hero } from '../content.json'

const sections = ['About', 'Interests', 'Contact']
const initials = hero.name.split(' ').map(word => word[0]).join('')

function SoundToggle() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  async function toggleSound() {
    const player = audio.current
    if (!player.paused) {
      player.pause()
      return
    }

    setFailed(false)
    try {
      await player.play()
    } catch (error) {
      // A second click can cancel playback while the file is still loading.
      if (error.name !== 'AbortError') setFailed(true)
    }
  }

  return (
    <div className="sound">
      <audio
        ref={audio}
        src={coast}
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setFailed(true)
        }}
      />
      <button
        type="button"
        className="sound-toggle"
        aria-label={playing ? 'Sound on, pause the waves' : 'Sound off, play the waves'}
        data-playing={playing}
        onClick={toggleSound}
      >
        <span className="waveform" aria-hidden="true"><i /><i /><i /><i /><i /></span>
        <span className="sound-label">Sound {playing ? 'on' : 'off'}</span>
      </button>
      {failed && <span className="sound-error" role="status">Couldn’t play audio. Try again.</span>}
    </div>
  )
}

export default function Header() {
  const [current, setCurrent] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const targets = sections.map(label => document.getElementById(label.toLowerCase()))
    function updateNavigation() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const active = targets.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * 0.4)
      setCurrent(atEnd ? 'contact' : active?.id ?? '')
      setScrolled(window.scrollY > 24)
    }
    updateNavigation()
    window.addEventListener('scroll', updateNavigation, { passive: true })
    window.addEventListener('resize', updateNavigation)
    return () => {
      window.removeEventListener('scroll', updateNavigation)
      window.removeEventListener('resize', updateNavigation)
    }
  }, [])

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="header-inner wrap">
        <a className="brand" href="#top" aria-label={initials + ', back to top'}>
          <img src="/icon.svg" width="46" height="46" alt="" />
          <span>{initials}</span>
        </a>
        <nav aria-label="Main">
          {sections.map(label => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={current === label.toLowerCase() ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <SoundToggle />
      </div>
    </header>
  )
}
