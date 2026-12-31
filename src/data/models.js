// Real models shown on the Products page. Each entry creates /products/<range>/<slug>.
// "range" is a slug from products.js. Specifications come from the maker's page in
// "source", read in December 2026. Leave out anything the source does not confirm.
//
// Photos: save a file named after the slug in src/assets/products, for example
// cisco-c9200l-24p-4g.jpg, and it replaces the drawing. Only use photos you have
// permission for, and add any required credit line in photo-credits.js.
const dellAsset = 'https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/'
const hpeDoc = 'https://www.hpe.com/us/en/collaterals/collateral.'
const me5 = 'https://www.delltechnologies.com/asset/no-no/products/storage/technical-support/powervault-me52xx-spec-sheet.pdf'
const oceanstor = 'https://e.huawei.com/en/products/storage/hybrid-flash-storage/oceanstor-5x10-v6'
const c9200 = 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9200-series-switches/nb-06-cat9200-ser-data-sheet-cte-en.html'
const c9300 = 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/data_sheet-c78-738977.html'
const s5735 = 'https://e.huawei.com/fr/products/switches/campus-switches/s5735-l-v2'
const c8200 = 'https://www.cisco.com/site/us/en/products/collateral/networking/sdwan-routers/8000-secure-routers/8200-series-secure-routers-ds.html'
const c8300 = 'https://www.cisco.com/c/en/us/products/collateral/routers/secure-routers/8300-series-secure-routers-ds.html'
const fw1200 = 'https://www.cisco.com/c/en/us/products/collateral/security/firewalls/secure-firewall-1200-series-ds.html'
const fw200 = 'https://www.cisco.com/c/en/us/products/collateral/security/firewalls/secure-firewall-200-series/secure-firewall-200-ds.html'
const defender = 'https://learn.microsoft.com/defender-business/mdb-faq'
const ws2025 = 'https://www.microsoft.com/licensing/guidance/Windows-Server-2025'
const m365 = 'https://www.microsoft.com/microsoft-365/business/with-teams-plans-and-pricing'

export const models = [
  {
    slug: 'dell-poweredge-t160', range: 'dell-poweredge', name: 'Dell PowerEdge T160', model: 'T160', art: 'tower',
    summary: 'Compact tower server for a small office or branch.',
    specs: [
      ['Form', '3U tower'],
      ['Processor', 'One Intel Xeon 6300 (up to 12 cores), Xeon E-2400 (up to 8 cores) or Pentium'],
      ['Memory', 'Up to 128 GB DDR5 ECC, 4 slots'],
      ['Drives', 'Up to 3 x 3.5-inch SAS/SATA, plus 2 x 2.5-inch on some configurations'],
      ['Expansion', 'Up to 2 PCIe slots'],
    ],
    source: 'https://www.dell.com/en-in/shop/ipovw/poweredge-t160',
  },
  {
    slug: 'dell-poweredge-t360', range: 'dell-poweredge', name: 'Dell PowerEdge T360', model: 'T360', art: 'tower',
    summary: 'Tower server with more drive bays and room for a small GPU.',
    specs: [
      ['Form', '4.5U tower'],
      ['Processor', 'One Intel Xeon 6300 (up to 12 cores), Xeon E-2400 (up to 8 cores) or Pentium'],
      ['Memory', 'Up to 128 GB DDR5 ECC, 4 slots'],
      ['Drives', 'Up to 8 x 3.5-inch SAS/SATA'],
      ['Expansion', 'Up to 4 PCIe slots, with support for one 60 W GPU'],
    ],
    source: 'https://www.dell.com/en-in/shop/ipovw/poweredge-t360',
  },
  {
    slug: 'dell-poweredge-r470', range: 'dell-poweredge', name: 'Dell PowerEdge R470', model: 'R470', art: 'server',
    summary: 'Single-processor 1U rack server with a high core count.',
    specs: [
      ['Form', '1U rack'],
      ['Processor', 'One Intel Xeon 6, up to 144 E-cores or 86 P-cores'],
      ['Memory', '16 DDR5 ECC slots, with capacity depending on the processor'],
      ['Drives', 'Front options include up to 10 x 2.5-inch SAS/SATA/NVMe or 8 x E3.S NVMe'],
      ['Expansion', 'Up to 4 PCIe Gen5 slots'],
      ['Management', 'iDRAC'],
    ],
    source: `${dellAsset}poweredge-r470-spec-sheet.pdf`,
  },
  {
    slug: 'dell-poweredge-r770', range: 'dell-poweredge', name: 'Dell PowerEdge R770', model: 'R770', art: 'server',
    summary: 'Two-processor 2U rack server for virtualisation and databases.',
    specs: [
      ['Form', '2U rack'],
      ['Processor', 'Two Intel Xeon 6, up to 144 E-cores or 86 P-cores each'],
      ['Memory', 'Up to 8 TB DDR5 ECC, 32 slots'],
      ['Drives', 'Options include up to 24 x 2.5-inch SAS/SATA or 32 x E3.S NVMe'],
      ['Expansion', 'Up to 8 PCIe Gen5 slots'],
    ],
    source: `${dellAsset}poweredge-r770-spec-sheet.pdf`,
  },
  {
    slug: 'hpe-proliant-dl360-gen12', range: 'hpe-proliant-dl', name: 'HPE ProLiant Compute DL360 Gen12', model: 'DL360 Gen12', art: 'server',
    summary: 'Dense 1U rack server with two processors.',
    specs: [
      ['Form', '1U rack'],
      ['Processor', 'Up to two Intel Xeon 6, up to 144 E-cores or 86 P-cores each'],
      ['Memory', 'Up to 8 TB DDR5, 32 slots'],
      ['Drives', 'Options include 10 x 2.5-inch, 4 x 3.5-inch or 20 x E3.S NVMe'],
      ['Expansion', 'PCIe 5.0 risers and OCP 3.0 slots'],
      ['Management', 'HPE iLO 7'],
    ],
    source: `${hpeDoc}a50006984enw.html`,
  },
  {
    slug: 'hpe-proliant-dl380-gen12', range: 'hpe-proliant-dl', name: 'HPE ProLiant Compute DL380 Gen12', model: 'DL380 Gen12', art: 'server',
    summary: 'Flexible 2U rack server for most data center work.',
    specs: [
      ['Form', '2U rack'],
      ['Processor', 'Up to two Intel Xeon 6, up to 144 E-cores or 86 P-cores each'],
      ['Memory', 'Up to 8 TB DDR5, 32 slots'],
      ['Drives', 'Options include up to 24 x 2.5-inch in front, 12 x 3.5-inch or 36 x EDSFF'],
      ['Expansion', 'Up to 8 PCIe Gen5 slots, plus OCP 3.0'],
      ['Management', 'HPE iLO 7'],
    ],
    source: `${hpeDoc}a00073551enw.html`,
  },
  {
    slug: 'hpe-proliant-ml30-gen11', range: 'hpe-proliant-ml', name: 'HPE ProLiant ML30 Gen11', model: 'ML30 Gen11', art: 'tower',
    summary: 'Entry tower server for a small business.',
    specs: [
      ['Form', '4U tower'],
      ['Processor', 'One Intel Xeon 6300 (up to 12 cores), Xeon E-2400 or Pentium'],
      ['Memory', 'Up to 128 GB DDR5, 4 slots'],
      ['Drives', '4 x 3.5-inch or 8 x 2.5-inch'],
      ['Expansion', '4 PCIe slots'],
      ['Management', 'HPE iLO 6'],
    ],
    source: `${hpeDoc}a50007008enw.html`,
  },
  {
    slug: 'hpe-proliant-ml110-gen11', range: 'hpe-proliant-ml', name: 'HPE ProLiant ML110 Gen11', model: 'ML110 Gen11', art: 'tower',
    summary: 'Single-processor tower with much more memory and storage.',
    specs: [
      ['Form', '4.5U tower, with an optional rack conversion kit'],
      ['Processor', 'One 4th or 5th Gen Intel Xeon Scalable, up to 32 cores'],
      ['Memory', 'Up to 1.5 TB DDR5, 16 slots'],
      ['Drives', 'Up to 16 x 2.5-inch or 8 x 3.5-inch'],
      ['Expansion', 'PCIe Gen5 x16 slots and an OCP 3.0 slot'],
      ['Management', 'HPE iLO 6'],
    ],
    source: `${hpeDoc}a00054055enw.html`,
  },
  {
    slug: 'hpe-proliant-ml350-gen12', range: 'hpe-proliant-ml', name: 'HPE ProLiant Compute ML350 Gen12', model: 'ML350 Gen12', art: 'tower',
    summary: 'Two-processor tower with data center capacity.',
    specs: [
      ['Form', '4U tower that converts to a 5U rack server'],
      ['Processor', 'Up to two Intel Xeon 6, up to 86 cores each'],
      ['Memory', 'Up to 8 TB DDR5, 32 slots'],
      ['Drives', 'Up to 3 drive cages, with 2.5-inch, 3.5-inch and EDSFF options'],
      ['Expansion', 'Up to 10 PCIe Gen5 slots'],
      ['Management', 'HPE iLO 7'],
    ],
    source: `${hpeDoc}a50006995enw.html`,
  },
  {
    slug: 'dell-powervault-me5212', range: 'dell-powervault-me', name: 'Dell PowerVault ME5212', model: 'ME5212', art: 'storage',
    summary: '2U array with large 3.5-inch drive bays.',
    specs: [
      ['Form', '2U, 12 x 3.5-inch bays'],
      ['Maximum drives', '264 with expansion enclosures'],
      ['Host connections', 'Fibre Channel, iSCSI or SAS'],
      ['Controllers', 'One or two, hot-swappable'],
      ['Data protection', 'RAID 1, 5, 6, 10 and ADAPT, with snapshots and replication'],
    ],
    source: me5,
  },
  {
    slug: 'dell-powervault-me5224', range: 'dell-powervault-me', name: 'Dell PowerVault ME5224', model: 'ME5224', art: 'storage',
    summary: '2U array for 2.5-inch SSDs and fast hard drives.',
    specs: [
      ['Form', '2U, 24 x 2.5-inch bays'],
      ['Maximum drives', '276 with expansion enclosures'],
      ['Host connections', 'Fibre Channel, iSCSI or SAS'],
      ['Controllers', 'One or two, hot-swappable'],
      ['Data protection', 'RAID 1, 5, 6, 10 and ADAPT, with snapshots and replication'],
    ],
    source: me5,
  },
  {
    slug: 'dell-powervault-me5284', range: 'dell-powervault-me', name: 'Dell PowerVault ME5284', model: 'ME5284', art: 'storage',
    summary: 'High-capacity 5U array for backup, video and archives.',
    specs: [
      ['Form', '5U, 84 x 3.5-inch bays'],
      ['Maximum drives', '336 with expansion enclosures'],
      ['Host connections', 'Fibre Channel, iSCSI or SAS'],
      ['Controllers', 'Two, hot-swappable'],
      ['Data protection', 'RAID 1, 5, 6, 10 and ADAPT, with snapshots and replication'],
    ],
    source: me5,
  },
  {
    slug: 'hpe-msa-2070', range: 'hpe-msa', name: 'HPE MSA 2070', model: 'MSA 2070', art: 'storage',
    summary: 'Shared storage array that you fill with the drives you need.',
    specs: [
      ['Form', '2U, for 2.5-inch or 3.5-inch drives'],
      ['Host connections', '16/32Gb Fibre Channel, 10/25GbE or 10GBASE-T iSCSI, or 12Gb SAS'],
      ['Controllers', 'Two, with 4 host ports each'],
      ['Expansion', 'Up to 9 drive enclosures, 240 x 2.5-inch or 120 x 3.5-inch drives in total'],
      ['Data protection', 'RAID 1, 5, 6, 10 and MSA-DP+, with 64 snapshots as standard'],
      ['Tiering and replication', 'With the optional Advanced Data Services licence'],
    ],
    source: `${hpeDoc}a50009222enw.html`,
  },
  {
    slug: 'hpe-msa-2072', range: 'hpe-msa', name: 'HPE MSA 2072', model: 'MSA 2072', art: 'storage',
    summary: 'Hybrid flash version that comes with SSDs and the advanced licence.',
    specs: [
      ['Form', '2U, for 2.5-inch drives'],
      ['Included', 'Two 1.92 TB SSDs and the Advanced Data Services licence'],
      ['Host connections', '16/32Gb Fibre Channel, 10/25GbE or 10GBASE-T iSCSI, or 12Gb SAS'],
      ['Data protection', 'RAID 1, 5, 6, 10 and MSA-DP+, with up to 512 snapshots'],
      ['Tiering and replication', 'Included'],
    ],
    source: `${hpeDoc}a50009222enw.html`,
  },
  {
    slug: 'huawei-oceanstor-5210', range: 'huawei-oceanstor', name: 'Huawei OceanStor 5210', model: 'OceanStor 5210', art: 'storage',
    summary: 'Hybrid flash array for block, file and object data.',
    specs: [
      ['Controllers', 'Up to 8'],
      ['Cache', '128 GB to 512 GB for two controllers'],
      ['Host ports', 'Up to 28 for each controller enclosure'],
      ['Protocols', 'FC, iSCSI, NFS, CIFS, NDMP and S3'],
      ['Drives', 'SAS SSD, SAS and NL-SAS'],
    ],
    source: oceanstor,
  },
  {
    slug: 'huawei-oceanstor-5310', range: 'huawei-oceanstor', name: 'Huawei OceanStor 5310', model: 'OceanStor 5310', art: 'storage',
    summary: 'Hybrid flash array with NVMe drives and more room to grow.',
    specs: [
      ['Controllers', 'Up to 16'],
      ['Cache', '128 GB to 2 TB for two controllers'],
      ['Host ports', 'Up to 40 for each controller enclosure'],
      ['Protocols', 'FC, iSCSI, NFS, CIFS, NDMP and S3, plus NVMe over FC, RoCE and TCP'],
      ['Drives', 'NVMe SSD, SAS SSD, SAS and NL-SAS'],
    ],
    source: oceanstor,
  },
  {
    slug: 'huawei-oceanstor-5510', range: 'huawei-oceanstor', name: 'Huawei OceanStor 5510', model: 'OceanStor 5510', art: 'storage',
    summary: 'Larger hybrid flash array for busy core systems.',
    specs: [
      ['Controllers', 'Up to 16'],
      ['Cache', '384 GB to 4 TB for two controllers'],
      ['Host ports', 'Up to 48 for each controller enclosure'],
      ['Protocols', 'FC, iSCSI, NFS, CIFS, NDMP and S3, plus NVMe over FC, RoCE and TCP'],
    ],
    source: oceanstor,
  },
  {
    slug: 'cisco-c9200l-24p-4g', range: 'cisco-catalyst', name: 'Cisco Catalyst 9200L, 24 ports PoE+', model: 'C9200L-24P-4G', art: 'switch',
    summary: 'Access switch for one small floor with phones, cameras and Wi-Fi.',
    specs: [
      ['Ports', '24 x 1G with PoE+'],
      ['Uplinks', '4 x 1G, fixed'],
      ['PoE power', '370 W, or 740 W with a second power supply'],
      ['Switching capacity', '56 Gbps'],
      ['Stacking', 'Up to 8 switches, 80 Gbps, with an optional kit'],
    ],
    source: c9200,
  },
  {
    slug: 'cisco-c9200l-48p-4g', range: 'cisco-catalyst', name: 'Cisco Catalyst 9200L, 48 ports PoE+', model: 'C9200L-48P-4G', art: 'switch',
    summary: 'Access switch for a full office floor.',
    specs: [
      ['Ports', '48 x 1G with PoE+'],
      ['Uplinks', '4 x 1G, fixed'],
      ['PoE power', '740 W, or 1,440 W with a second power supply'],
      ['Switching capacity', '104 Gbps'],
      ['Stacking', 'Up to 8 switches, 80 Gbps, with an optional kit'],
    ],
    source: c9200,
  },
  {
    slug: 'cisco-c9300l-48p-4x', range: 'cisco-catalyst', name: 'Cisco Catalyst 9300L, 48 ports PoE+', model: 'C9300L-48P-4X', art: 'switch',
    summary: '48-port switch with 10G uplinks for busier networks.',
    specs: [
      ['Ports', '48 x 1G with PoE+'],
      ['Uplinks', '4 x 10G/1G, fixed'],
      ['PoE power', '505 W with the standard power supply'],
      ['Switching capacity', '176 Gbps'],
      ['Stacking', 'StackWise-320, with an optional kit'],
    ],
    source: c9300,
  },
  {
    slug: 'cisco-c9300-48p', range: 'cisco-catalyst', name: 'Cisco Catalyst 9300, 48 ports PoE+', model: 'C9300-48P', art: 'switch',
    summary: '48-port switch with modular uplinks and fast stacking.',
    specs: [
      ['Ports', '48 x 1G with PoE+'],
      ['Uplinks', 'Modular, chosen to suit your network'],
      ['PoE power', '437 W with the standard supply, 822 W with the 1,100 W supply'],
      ['Switching capacity', '256 Gbps'],
      ['Stacking', 'StackWise-480'],
    ],
    source: c9300,
  },
  {
    slug: 'huawei-s5735-l24p4s-a-v2', range: 'huawei-cloudengine', name: 'Huawei CloudEngine S5735-L, 24 ports PoE', model: 'S5735-L24P4S-A-V2', art: 'switch',
    summary: 'Gigabit PoE access switch for phones, cameras and Wi-Fi.',
    specs: [
      ['Ports', '24 x 10/100/1000BASE-T with PoE'],
      ['Uplinks', '4 x 1G SFP'],
      ['Switching capacity', '56 Gbps'],
      ['Forwarding rate', '42 Mpps'],
    ],
    source: s5735,
  },
  {
    slug: 'huawei-s5735-l24t4xe-a-v2', range: 'huawei-cloudengine', name: 'Huawei CloudEngine S5735-L, 24 ports, 10G uplinks', model: 'S5735-L24T4XE-A-V2', art: 'switch',
    summary: 'Gigabit switch with 10G uplinks, for desks that need no PoE.',
    specs: [
      ['Ports', '24 x 10/100/1000BASE-T'],
      ['Uplinks', '4 x 10G SFP+'],
      ['Stacking', '2 dedicated stack ports'],
      ['Switching capacity', '176 Gbps'],
      ['Forwarding rate', '132 Mpps'],
    ],
    source: s5735,
  },
  {
    slug: 'huawei-s5735-l48p4xe-a-v2', range: 'huawei-cloudengine', name: 'Huawei CloudEngine S5735-L, 48 ports PoE, 10G uplinks', model: 'S5735-L48P4XE-A-V2', art: 'switch',
    summary: 'PoE switch for a full floor, with 10G uplinks to the core.',
    specs: [
      ['Ports', '48 x 10/100/1000BASE-T with PoE'],
      ['Uplinks', '4 x 10G SFP+'],
      ['Stacking', '2 dedicated stack ports'],
      ['Switching capacity', '224 Gbps'],
      ['Forwarding rate', '168 Mpps'],
    ],
    source: s5735,
  },
  {
    slug: 'cisco-c8211-g2', range: 'cisco-routers', name: 'Cisco 8200 Series Secure Router C8211', model: 'C8211-G2', art: 'compact',
    summary: 'Desktop router for a branch office.',
    specs: [
      ['Ports', '2 x 1G RJ-45/SFP combo and 4 x 1G RJ-45'],
      ['Forwarding', '5.6 Gbps'],
      ['SD-WAN', '2 Gbps'],
      ['Threat protection', '1 Gbps'],
      ['Memory', '8 GB'],
      ['Form', 'Desktop, can be rack-mounted'],
    ],
    source: c8200,
  },
  {
    slug: 'cisco-c8231-g2', range: 'cisco-routers', name: 'Cisco 8200 Series Secure Router C8231', model: 'C8231-G2', art: 'compact',
    summary: 'Branch router with 10G and 2.5G ports.',
    specs: [
      ['Ports', '2 x 1/10G SFP+, 4 x 2.5G RJ-45 and 4 x 1G RJ-45'],
      ['Forwarding', '19 Gbps'],
      ['SD-WAN', '4 Gbps'],
      ['Threat protection', '1 Gbps'],
      ['Memory', '8 GB'],
      ['Form', 'Desktop, can be rack-mounted'],
    ],
    source: c8200,
  },
  {
    slug: 'cisco-c8375-e-g2', range: 'cisco-routers', name: 'Cisco 8300 Series Secure Router C8375-E', model: 'C8375-E-G2', art: 'firewall',
    summary: 'Modular rack router for a head office or large branch.',
    specs: [
      ['Ports', '2 x 10G SFP+ and 4 x 2.5G RJ-45'],
      ['Forwarding', '38 Gbps'],
      ['SD-WAN', '12 Gbps'],
      ['Threat protection', '7 Gbps'],
      ['Memory', '16 GB, upgradeable to 32 GB'],
      ['Modules', 'One NIM, one SM and one cellular slot'],
      ['Form', '1U rack'],
    ],
    source: c8300,
  },
  {
    slug: 'cisco-secure-firewall-220', range: 'cisco-secure-firewall', name: 'Cisco Secure Firewall 220', model: '220', art: 'compact',
    summary: 'Quiet, fanless firewall for a small office.',
    specs: [
      ['Inspected throughput', '1.5 Gbps with application control and IPS'],
      ['VPN throughput', '1.2 Gbps'],
      ['VPN peers', '50'],
      ['Ports', '4 x 1G RJ-45 and 1 x 1G SFP'],
      ['Form', 'Fanless desktop, with rack and wall mounts available'],
    ],
    source: fw200,
  },
  {
    slug: 'cisco-secure-firewall-1210ce', range: 'cisco-secure-firewall', name: 'Cisco Secure Firewall 1210CE', model: '1210CE', art: 'compact',
    summary: 'Compact firewall for a branch with a faster connection.',
    specs: [
      ['Inspected throughput', '6 Gbps with application control and IPS'],
      ['VPN throughput', '5 Gbps'],
      ['VPN peers', '200'],
      ['Ports', '8 x 1G RJ-45'],
      ['Form', 'Compact desktop'],
    ],
    source: fw1200,
  },
  {
    slug: 'cisco-secure-firewall-1220cx', range: 'cisco-secure-firewall', name: 'Cisco Secure Firewall 1220CX', model: '1220CX', art: 'compact',
    summary: 'Compact firewall with 10G fibre ports.',
    specs: [
      ['Inspected throughput', '9 Gbps with application control and IPS'],
      ['VPN throughput', '10 Gbps'],
      ['VPN peers', '300'],
      ['Ports', '8 x 1G RJ-45 and 2 x SFP+'],
      ['Form', 'Compact desktop'],
    ],
    source: fw1200,
  },
  {
    slug: 'cisco-secure-firewall-1240', range: 'cisco-secure-firewall', name: 'Cisco Secure Firewall 1240', model: '1240', art: 'firewall',
    summary: 'Rack firewall for a head office with many VPN links.',
    specs: [
      ['Inspected throughput', '12 Gbps with application control and IPS'],
      ['VPN throughput', '18 Gbps'],
      ['VPN peers', '1,000'],
      ['Ports', '8 x 1G RJ-45 and 4 x SFP+'],
      ['Form', '1U rack'],
    ],
    source: fw1200,
  },
  {
    slug: 'microsoft-defender-for-business', range: 'microsoft-defender', name: 'Microsoft Defender for Business', model: 'Defender for Business', art: 'software',
    summary: 'Device protection for companies with up to 300 users.',
    specs: [
      ['Users', 'Up to 300'],
      ['Devices', 'Up to five for each user licence'],
      ['Platforms', 'Windows, Mac, Android and iOS'],
      ['How to buy', 'On its own, or included in Microsoft 365 Business Premium'],
    ],
    source: defender,
  },
  {
    slug: 'microsoft-defender-for-business-servers', range: 'microsoft-defender', name: 'Microsoft Defender for Business servers', model: 'Defender for Business servers', art: 'software',
    summary: 'Add-on that brings your servers under the same protection.',
    specs: [
      ['Licence', 'One for each server'],
      ['Platforms', 'Windows Server and Linux'],
      ['Limit', 'Up to 60 servers'],
      ['Requires', 'Defender for Business or Microsoft 365 Business Premium'],
    ],
    source: defender,
  },
  {
    slug: 'apc-smt1500rmi2uc', range: 'rack-ups-systems', name: 'APC Smart-UPS 1500VA', model: 'SMT1500RMI2UC', art: 'ups',
    summary: 'Line-interactive UPS for a small rack.',
    specs: [
      ['Capacity', '1,500 VA'],
      ['Type', 'Line-interactive with automatic voltage regulation'],
      ['Outlets', '4 x IEC C13, 230 V'],
      ['Form', '2U rack'],
      ['Monitoring', 'LCD screen, SmartConnect port and SmartSlot'],
    ],
    source: 'https://www.se.com/sg/en/product/SMT1500RMI2U/apc-smartups-line-interactive-1500va-rackmount-2u-230v-4x-iec-c13-outlets-smartslot-avr-lcd',
  },
  {
    slug: 'apc-smt3000rmi2uc', range: 'rack-ups-systems', name: 'APC Smart-UPS 3000VA', model: 'SMT3000RMI2UC', art: 'ups',
    summary: 'Line-interactive UPS for several servers and switches.',
    specs: [
      ['Capacity', '3,000 VA / 2,700 W'],
      ['Type', 'Line-interactive, pure sine wave'],
      ['Outlets', '8 x IEC C13 and 1 x IEC C19, 230 V'],
      ['Form', '2U rack'],
      ['Monitoring', 'LCD screen, SmartConnect port and SmartSlot'],
    ],
    source: 'https://www.se.com/ph/en/product/SMT3000RMI2UC',
  },
  {
    slug: 'apc-srt3000rmxli', range: 'rack-ups-systems', name: 'APC Smart-UPS SRT 3000VA', model: 'SRT3000RMXLI', art: 'ups',
    summary: 'Online UPS for equipment that needs constant clean power.',
    specs: [
      ['Capacity', '3,000 VA / 2,700 W'],
      ['Type', 'Online double-conversion, pure sine wave'],
      ['Running time', 'Up to 10 external battery packs can be added'],
      ['Voltage', '230 V'],
      ['Form', '2U rack, converts to a tower'],
    ],
    source: 'https://www.se.com/za/en/product/SRT3000RMXLI/smartups-srt-3kva-rm-230v/',
  },
  {
    slug: 'apc-ar3100', range: 'server-racks-and-cabling', name: 'APC NetShelter SX 42U', model: 'AR3100', art: 'cabinet',
    summary: 'Full-height server cabinet with side panels.',
    specs: [
      ['Height', '42U'],
      ['Footprint', '600 mm wide x 1,070 mm deep'],
      ['Included', 'Side panels'],
      ['Colour', 'Black'],
    ],
    source: 'https://www.se.com/il/en/product/AR3100/apc-netshelter-sx-42u-server-rack-enclosure-600mm-x-1070mm-w-sides-black',
  },
  {
    slug: 'windows-server-2025-essentials', range: 'windows-server', name: 'Windows Server 2025 Essentials', model: '2025 Essentials', art: 'software',
    summary: 'First server for a small business, bought with the hardware.',
    specs: [
      ['Users and devices', 'Up to 25 users and 50 devices'],
      ['Server', 'One processor socket, up to 10 cores'],
      ['Sold through', 'Server hardware makers only'],
    ],
    source: ws2025,
  },
  {
    slug: 'windows-server-2025-standard', range: 'windows-server', name: 'Windows Server 2025 Standard', model: '2025 Standard', art: 'software',
    summary: 'For servers with few or no virtual machines.',
    specs: [
      ['Virtual machines', 'Two on a fully licensed server, and more by adding licences'],
      ['Server licence', 'Per core, minimum 8 for each processor and 16 for each server'],
      ['Access licence', 'A CAL for each user or device'],
    ],
    source: ws2025,
  },
  {
    slug: 'windows-server-2025-datacenter', range: 'windows-server', name: 'Windows Server 2025 Datacenter', model: '2025 Datacenter', art: 'software',
    summary: 'For servers that run many virtual machines.',
    specs: [
      ['Virtual machines', 'Unlimited on the licensed server'],
      ['Server licence', 'Per core, minimum 8 for each processor and 16 for each server'],
      ['Access licence', 'A CAL for each user or device'],
    ],
    source: ws2025,
  },
  {
    slug: 'microsoft-365-business-basic', range: 'microsoft-365', name: 'Microsoft 365 Business Basic', model: 'Business Basic', art: 'software',
    summary: 'Company email, file storage and web versions of the Office apps.',
    specs: [
      ['Office apps', 'Web and mobile'],
      ['Mailbox', '100 GB, plus a 50 GB archive'],
      ['OneDrive', '1 TB for each user'],
      ['Users', 'Up to 300'],
    ],
    source: m365,
  },
  {
    slug: 'microsoft-365-business-standard', range: 'microsoft-365', name: 'Microsoft 365 Business Standard', model: 'Business Standard', art: 'software',
    summary: 'Adds the desktop Office apps for daily document work.',
    specs: [
      ['Office apps', 'Desktop, web and mobile'],
      ['Mailbox', '100 GB, plus a 50 GB archive'],
      ['OneDrive', '1 TB for each user'],
      ['Users', 'Up to 300'],
    ],
    source: m365,
  },
  {
    slug: 'microsoft-365-business-premium', range: 'microsoft-365', name: 'Microsoft 365 Business Premium', model: 'Business Premium', art: 'software',
    summary: 'Adds device management and stronger protection.',
    specs: [
      ['Office apps', 'Desktop, web and mobile'],
      ['Mailbox', '100 GB, plus a 1.5 TB archive'],
      ['OneDrive', '1 TB for each user'],
      ['Security', 'Defender for Business, Defender for Office 365 Plan 1 and Intune Plan 1'],
      ['Users', 'Up to 300'],
    ],
    source: m365,
  },
  {
    slug: 'oracle-database-standard-edition-2', range: 'oracle-database', name: 'Oracle Database Standard Edition 2', model: 'Standard Edition 2', art: 'software',
    summary: 'Database for one or several applications on a smaller server.',
    specs: [
      ['Server limit', 'Maximum of two processor sockets'],
      ['Cores', 'Licence cost does not rise with the number of cores in a socket'],
      ['High availability', 'Failover to a second server with Standard Edition High Availability'],
    ],
    source: 'https://www.oracle.com/database/technologies/standard-edition-2-faq.html',
  },
  {
    slug: 'oracle-ai-database-26ai-enterprise-edition', range: 'oracle-database', name: 'Oracle AI Database 26ai Enterprise Edition', model: '26ai Enterprise Edition', art: 'software',
    summary: 'Oracle’s newest database release for large and critical systems.',
    specs: [
      ['Release', '26ai, available for your own servers since January 2026'],
      ['Platform', 'Linux x86-64'],
    ],
    source: 'https://blogs.oracle.com/database/ga-of-oracle-ai-database-26ai-for-linux-x86-64-on-premises-platforms',
  },
]

export const modelsIn = (range) => models.filter((m) => m.range === range)
export const modelBySlug = (range, slug) => models.find((m) => m.range === range && m.slug === slug)
// The name with its model number, without saying the number twice.
export const fullName = (m) => (m.name.includes(m.model) ? m.name : `${m.name} (${m.model})`)

// The brand shown above a model's name. Windows is the one name that does not start with its maker.
export const makerOf = (m) => m.name.split(' ')[0].replace('Windows', 'Microsoft')

// Shown on the home page, one or two from each category.
export const featured = [
  'hpe-proliant-dl380-gen12', 'dell-poweredge-r770', 'cisco-c9300-48p', 'cisco-secure-firewall-1220cx',
  'dell-powervault-me5224', 'huawei-oceanstor-5310', 'apc-smt3000rmi2uc', 'windows-server-2025-standard',
].map((slug) => models.find((m) => m.slug === slug))
