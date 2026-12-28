import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import technology from '../assets/technology.webp'
import spirituality from '../assets/spirituality.webp'
import psychology from '../assets/psychology.webp'
import { interests } from '../content.json'

const illustrations = { technology, spirituality, psychology }

export default function Interests() {
  const [selected, setSelected] = useState(interests[0].id)

  return (
    <section className="interests chapter wrap" id="interests" aria-labelledby="interests-title">
      <div className="subjects">
        <h2 id="interests-title">My <em>interests</em></h2>
        {interests.map(({ id, category, description, items }) => {
          const open = selected === id
          const Icon = open ? Minus : Plus
          return (
            <article key={id} className="subject">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => setSelected(open ? null : id)}
                >
                  {category}
                  <Icon aria-hidden="true" size={23} strokeWidth={1.4} />
                </button>
              </h3>
              <div id={id} hidden={!open} className="subject-description">
                <p>{description}</p>
                <ul>
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
      <div className="illustrations" aria-hidden="true">
        {interests.map(({ id }) => (
          <img
            key={id}
            className={id === selected ? 'current' : undefined}
            src={illustrations[id]}
            width="720" height="720" alt=""
            loading="lazy" decoding="async"
          />
        ))}
        {!selected && <img className="current eye" src="/icon.svg" width="64" height="64" alt="" />}
      </div>
    </section>
  )
}
