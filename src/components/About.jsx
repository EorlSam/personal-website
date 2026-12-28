import { about } from '../content.json'
import study from '../assets/study.webp'

export default function About() {
  return (
    <section className="about chapter wrap" id="about" aria-labelledby="about-title">
      <div className="study">
        <img src={study} width="820" height="1025" loading="lazy" decoding="async" alt="" />
      </div>
      <div className="bio">
        <p className="eyebrow">About me</p>
        <h2 id="about-title">Hi, I’m <em>Samuel.</em></h2>
        {about.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  )
}
