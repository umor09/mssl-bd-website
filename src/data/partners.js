// Logos shown near the bottom of the home page. To change the list, add or remove
// an entry and its file in src/assets/brands. "width" evens out the visual size.
// The heading says "work with". Only change it to "official partner" wording for
// companies that have confirmed it.
import cisco from '../assets/brands/cisco.svg'
import dell from '../assets/brands/dell.svg'
import hpe from '../assets/brands/hpe.svg'
import huawei from '../assets/brands/huawei.svg'
import microsoft from '../assets/brands/microsoft.svg'
import oracle from '../assets/brands/oracle.svg'

export const partnersHeading = 'Brands we work with'

export const partners = [
  { name: 'Dell', logo: dell, width: 72 },
  { name: 'Hewlett Packard Enterprise', logo: hpe, width: 118 },
  { name: 'Cisco', logo: cisco, width: 104 },
  { name: 'Huawei', logo: huawei, width: 84 },
  { name: 'Microsoft', logo: microsoft, width: 150 },
  { name: 'Oracle', logo: oracle, width: 142 },
]
