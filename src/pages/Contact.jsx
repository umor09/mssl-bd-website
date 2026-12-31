import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import CompanyFact from '../components/CompanyFact.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { company } from '../data/company.js'
import { services } from '../data/services.js'
import { composeEnquiry, mailtoHref } from '../lib/enquiry.js'

const topics = ['General enquiry', 'Product advice', 'Site visit', ...services.map((s) => s.name)]
const empty = { name: '', company: '', contact: '', topic: topics[0], message: '' }

export default function Contact() {
  const [params] = useSearchParams()
  const about = params.get('about')
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(null)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    if (about) setForm((f) => ({ ...f, topic: about.slice(0, 80) }))
  }, [about])

  const field = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  })

  function submit(e) {
    e.preventDefault()
    const enquiry = composeEnquiry(form)
    setSent(enquiry)
    setCopied('')
    if (company.email) window.location.href = mailtoHref(company.email, enquiry)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${sent.subject}\n\n${sent.body}`)
      setCopied('Copied')
    } catch {
      setCopied('Copying was blocked. Select the text above instead.')
    }
  }

  return (
    <>
      <PageTitle title="Contact us" image="help-desk-support">
        <p>Ask for a quotation, a site survey or advice on a problem you are having now.</p>
      </PageTitle>
      <section className="band">
        <div className="wrap contact">
          <form onSubmit={submit}>
            <div className="pair">
              <label>Your name<input {...field('name')} autoComplete="name" required /></label>
              <label>Company (optional)<input {...field('company')} autoComplete="organization" /></label>
            </div>
            <label>Email or phone number<input {...field('contact')} required /></label>
            <label>
              Subject
              <select {...field('topic')}>
                {!topics.includes(form.topic) && <option>{form.topic}</option>}
                {topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>What do you need?<textarea {...field('message')} rows="6" required /></label>
            <button className="btn" type="submit">Prepare email</button>
            <p className="note">This opens your email app with the message filled in. Nothing is sent until you press send there.</p>
            {sent && (
              <div className="ready" role="status">
                <h2>Your message is ready</h2>
                <p>
                  {company.email
                    ? `If your email app did not open, copy this and send it to ${company.email}.`
                    : 'The company email address has not been added to this site yet, so nothing was sent. You can copy your message.'}
                </p>
                <pre>{sent.subject}{'\n\n'}{sent.body}</pre>
                <button className="btn dark" type="button" onClick={copy}>Copy message</button> {copied}
              </div>
            )}
          </form>
          <aside>
            <h2>Reach us directly</h2>
            <dl>
              {[['phone', 'Phone'], ['email', 'Email'], ['address', 'Office'], ['hours', 'Hours']].map(([f, label]) => (
                <div key={f}><dt>{label}</dt><dd><CompanyFact field={f} /></dd></div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
    </>
  )
}
