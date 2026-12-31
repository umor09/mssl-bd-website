import { company } from './data/company.js'
import { serviceBySlug, services } from './data/services.js'

const pages = {
  '/': [
    `${company.name} | Servers, networks, security and software`,
    'IT infrastructure, networking, cybersecurity, cloud, backup, support and custom software for businesses in Bangladesh.',
  ],
  '/products': ['Products', 'Servers, storage, networking, security, power and software licences, quoted for your workload.'],
  '/services': ['Services', 'Nine IT services, from server room setup and network management to software development and help desk support.'],
  '/about': ['About us', `How ${company.name} works, and what customers can expect from an IT project with us.`],
  '/contact': ['Contact', `Ask ${company.name} for a quotation, a site survey or technical advice.`],
}

export const paths = [...Object.keys(pages), ...services.map((s) => `/services/${s.slug}`)]

export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const service = path.startsWith('/services/') && serviceBySlug(path.slice('/services/'.length))
  const [title, description] = service
    ? [service.name, service.short]
    : pages[path] ?? ['Page not found', 'This page does not exist.']
  return { title: path === '/' ? title : `${title} | ${company.name}`, description }
}
