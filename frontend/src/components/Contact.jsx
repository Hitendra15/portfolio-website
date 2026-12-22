import { useState } from 'react'
import { Linkedin, Mail, MessageCircle } from 'lucide-react'
import { useProfile } from '../hooks/useProfile'
import { sendContactMessage } from '../services/portfolioApi'

const emptyForm = { name: '', email: '', subject: '', message: '' }

function Field({ label, name, error, as: Input = 'input', ...props }) {
  return (
    <label className="field">
      {label}
      <Input name={name} required aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...props} />
      {error && <span id={`${name}-error`} className="text-danger">{error}</span>}
    </label>
  )
}

export default function Contact({ heading = true }) {
  const profile = useProfile()
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [feedback, setFeedback] = useState('')
  const [errors, setErrors] = useState({})

  const update = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setFeedback('')
    setErrors({})
    try {
      await sendContactMessage(form)
      setForm(emptyForm)
      setStatus('success')
      setFeedback("Your message has been sent. I'll reply by email.")
    } catch (error) {
      setStatus('error')
      setErrors(error.fieldErrors || {})
      setFeedback(`${error.message} You can also email me at ${profile.email}.`)
    }
  }

  const field = (name) => ({ name, value: form[name], onChange: update, error: errors[name] })
  const whatsapp = (profile.phone || '').replace(/\D/g, '')

  return (
    <section id="contact" className="section">
      <div className="shell grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          {heading && <h2 className="title mb-3">Get in touch</h2>}
          <p className="max-w-[44ch] text-lg text-muted">Hiring for a Python or Django role, or need help with a backend? Send a message or use any of these.</p>
          <ul className="mt-7 space-y-4">
            <li><a href={`mailto:${profile.email}`} className="text-link break-all"><Mail size={19} aria-hidden="true" /> {profile.email}</a></li>
            {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link"><Linkedin size={19} aria-hidden="true" /> LinkedIn</a></li>}
            {whatsapp && <li><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="text-link"><MessageCircle size={19} aria-hidden="true" /> WhatsApp</a></li>}
          </ul>
        </div>

        <form onSubmit={submit} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" {...field('name')} minLength={2} maxLength={100} autoComplete="name" />
            <Field label="Email" {...field('email')} type="email" maxLength={254} autoComplete="email" />
          </div>
          <Field label="Subject" {...field('subject')} minLength={3} maxLength={200} />
          <Field label="Message" {...field('message')} as="textarea" minLength={10} rows={5} />
          <button type="submit" className="btn btn-primary justify-self-start" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          <p role="status" className={status === 'error' ? 'text-danger' : 'text-accent'}>{feedback}</p>
        </form>
      </div>
    </section>
  )
}
