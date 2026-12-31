import { company } from './data/company.js'
import { fullName, modelBySlug, models } from './data/models.js'
import { productBySlug, products } from './data/products.js'
import { serviceBySlug, services } from './data/services.js'

const pages = {
  '/': [
    `${company.name} | Servers, networks, security and software`,
    'IT infrastructure, networking, cybersecurity, cloud, backup, support and custom software for businesses in Bangladesh.',
  ],
  '/products': ['Products', 'Dell, HPE, Cisco, Huawei, APC, Microsoft and Oracle models with specifications, quoted for your workload.'],
  '/services': ['Services', 'Nine IT services, from server room setup and network management to software development and help desk support.'],
  '/about': ['About us', `How ${company.name} works, and what customers can expect from an IT project with us.`],
  '/contact': ['Contact', `Ask ${company.name} for a quotation, a site survey or technical advice.`],
}

export const paths = [
  ...Object.keys(pages),
  ...products.map((p) => `/products/${p.slug}`),
  ...models.map((m) => `/products/${m.range}/${m.slug}`),
  ...services.map((s) => `/services/${s.slug}`),
]

export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const [, section, slug, modelSlug] = path.split('/')
  const model = section === 'products' && modelSlug && modelBySlug(slug, modelSlug)
  const service = section === 'services' && !modelSlug && serviceBySlug(slug)
  const product = section === 'products' && !modelSlug && productBySlug(slug)
  const [title, description] =
    (model && [fullName(model), `${model.summary} ${model.specs.map((x) => x.join(': ')).join('. ')}.`.slice(0, 300)]) ||
    (service && [service.name, service.short]) ||
    (product && [product.name, product.use]) ||
    pages[path] || ['Page not found', 'This page does not exist.']
  return { title: path === '/' ? title : `${title} | ${company.name}`, description }
}
