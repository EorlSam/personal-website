import { useEffect, useState } from 'react'
import { ArrowDown, MapPin } from 'lucide-react'
import { about, hero } from '../content.json'
import Orrery from './Orrery'
import coast from '../assets/coast.webp'
import portrait from '../assets/coast-portrait.webp'

const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: about.timeZone,
  hour: '2-digit',
  minute: '2-digit',
})

function Location() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])

  return (
    <p className="location">
      <MapPin size={16} aria-hidden="true" />
      {about.location}
      <time dateTime={now.toISOString()}>{localTime.format(now)}</time>
    </p>
  )
}

export default function Hero() {
  const [first, ...last] = hero.name.split(' ')

  return (
    <section className="hero" aria-labelledby="name">
      <picture>
        <source media="(max-width: 800px), (max-aspect-ratio: 9/10)" srcSet={portrait} />
        <img className="coast" src={coast} width="1774" height="887" fetchPriority="high" alt="" />
      </picture>
      <div className="stars" aria-hidden="true" />
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <p className="eyebrow">{hero.title}</p>
          <h1 id="name">{first} <em>{last.join(' ')}</em></h1>
          <p className="intro">{hero.intro}</p>
          <a className="explore" href="#about">
            <span className="arrow-circle"><ArrowDown size={19} aria-hidden="true" /></span>
            More about me
          </a>
        </div>
        <Orrery />
        <Location />
      </div>
    </section>
  )
}
