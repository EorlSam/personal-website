import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { contact, hero } from '../content.json'

function Email() {
  const [feedback, setFeedback] = useState('')
  const timeout = useRef()
  const address = useRef(null)

  useEffect(() => () => clearTimeout(timeout.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setFeedback('Copied')
    } catch {
      window.getSelection()?.selectAllChildren(address.current)
      setFeedback('Select and copy the address')
    }
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setFeedback(''), 3000)
  }

  return (
    <div className="email">
      <a href={'mailto:' + contact.email} ref={address}>{contact.email}</a>
      <button type="button" aria-label="Copy email address" onClick={copyEmail}>
        {feedback === 'Copied' ? <Check size={19} /> : <Copy size={18} />}
      </button>
      <span className="copy-feedback" role="status">{feedback}</span>
    </div>
  )
}

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-content">
          <h2 id="contact-title">Get in <em>touch</em></h2>
          <Email />
          <div className="social">
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="colophon">
          <p>© {new Date().getFullYear()} {hero.name}</p>
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
