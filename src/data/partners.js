// Brand logos shown near the bottom of the home page, as listed by the company
// in December 2026. To change the list, add or remove an entry and its file in
// src/assets/brands. "width" evens out the visual size of the logos.
// With "logo: null" the name is shown as text.
import cisco from '../assets/brands/cisco.svg'
import dell from '../assets/brands/dell.svg'
import godaddy from '../assets/brands/godaddy.svg'
import hpe from '../assets/brands/hpe.svg'
import huawei from '../assets/brands/huawei.svg'
import microsoft from '../assets/brands/microsoft.svg'
import namecheap from '../assets/brands/namecheap.svg'
import oracle from '../assets/brands/oracle.svg'

export const partnersHeading = 'Brands we work with'

export const partners = [
  { name: 'Dell', logo: dell, width: 72 },
  { name: 'Hewlett Packard Enterprise', logo: hpe, width: 128 }, // logo introduced in June 2025
  { name: 'Microsoft', logo: microsoft, width: 150 },
  { name: 'Oracle', logo: oracle, width: 142 },
  { name: 'Huawei', logo: huawei, width: 84 },
  { name: 'Namecheap', logo: namecheap, width: 88 },
  { name: 'GoDaddy', logo: godaddy, width: 76 },
  { name: 'Cisco', logo: cisco, width: 104 },
]
