export function composeEnquiry({ name, company, contact, topic, message }) {
  const subject = `Enquiry: ${topic}`
  const body = [
    message.trim(),
    '',
    `Name: ${name.trim()}`,
    company.trim() && `Company: ${company.trim()}`,
    `Reply to: ${contact.trim()}`,
  ]
    .filter((line) => line !== false && line !== null)
    .filter((line, i) => line !== '' || i === 1)
    .join('\n')
  return { subject, body }
}

export const mailtoHref = (email, { subject, body }) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
