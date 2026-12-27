import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/TechIcon'
import { profile } from '../data/profile'

const checks = {
  name: (v) => (v.trim() ? '' : 'Enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address such as name@company.com.'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'),
}

function Field({ id, label, error, value, onChange, area, ...rest }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="mb-1.5 block font-semibold">{label}</label>
      <Tag id={`contact-${id}`} name={id} value={value} onChange={(e) => onChange(id, e.target.value)} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `contact-${id}-error` : undefined} className="field" {...rest} />
      {error && <p id={`contact-${id}-error`} className="mt-1.5 text-warn">{error}</p>}
    </div>
  )
}

/** There is no server. The form writes the email, and the visitor sends it from their own mailbox. */
function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [ready, setReady] = useState(null)

  const change = (id, value) => {
    setValues((v) => ({ ...v, [id]: value }))
    setErrors((e) => ({ ...e, [id]: '' }))
    setReady(null)
  }
  const submit = (e) => {
    e.preventDefault()
    const found = Object.fromEntries(Object.entries(checks).map(([id, check]) => [id, check(values[id])]))
    setErrors(found)
    const first = Object.keys(found).find((id) => found[id])
    if (first) return document.getElementById(`contact-${first}`).focus()
    const subject = encodeURIComponent(`Portfolio: message from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)
    setReady({ gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}` })
    location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }
  return (
    <form noValidate onSubmit={submit} className="space-y-5 rounded-2xl border border-line bg-raised p-6 sm:p-8">
      <Field id="name" label="Your name" autoComplete="name" value={values.name} error={errors.name} onChange={change} />
      <Field id="email" label="Your email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={change} />
      <Field id="message" label="Message" area rows={5} value={values.message} error={errors.message} onChange={change} />
      <button type="submit" className="btn btn-main w-full sm:w-auto"><Mail aria-hidden="true" className="size-4" />Write the email</button>
      <div role="status">
        {ready ? (
          <p>Your email app should open with the message filled in. It is not sent until you press Send there. If nothing opened, <a className="link font-semibold" href={ready.gmail} target="_blank" rel="noreferrer">write it in Gmail</a>.</p>
        ) : <p className="text-soft">This opens your email app with the message filled in. This site stores nothing.</p>}
      </div>
    </form>
  )
}

export function Contact() {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied('Copied') } catch { setCopied('Select the address to copy it') }
    setTimeout(() => setCopied(''), 2500)
  }
  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line bg-navy">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <h2 id="contact-title" className="h2">Contact</h2>
          <p className="mt-5 max-w-lg text-xl">Do you have an internship, a project or a question about my code? I would like to hear from you.</p>
          <div className="mt-8">
            <a href={`mailto:${profile.email}`} className="link text-[clamp(1.05rem,4.4vw,1.5rem)] font-bold tracking-tight [overflow-wrap:anywhere]">{profile.email}</a>
            <div className="mt-3 flex items-center gap-3">
              <button type="button" onClick={copy} className="btn btn-line min-h-11">{copied === 'Copied' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}Copy address</button>
              <span role="status" className="text-soft">{copied}</span>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.linkedin} className="btn btn-line"><LinkedInIcon />LinkedIn</a>
            <a href={profile.github} className="btn btn-line"><GitHubIcon />GitHub</a>
          </div>
          <p className="mt-8 text-soft">{profile.location}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
