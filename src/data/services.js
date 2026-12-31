export const services = [
  {
    slug: 'it-infrastructure-setup',
    name: 'IT infrastructure setup',
    short: 'Server rooms, racks, cabling and hardware, designed and installed as one system.',
    intro:
      'We plan the room, the power, the racks and the equipment together, then install and test them before your team moves in.',
    includes: [
      ['Site survey', 'Space, power, cooling and cable routes checked before anything is ordered.'],
      ['Rack and cabling', 'Structured cabling, patch panels and labelled runs that the next engineer can follow.'],
      ['Server and storage installation', 'Mounting, firmware updates, RAID and operating system or hypervisor setup.'],
      ['Power protection', 'UPS sizing for your actual load, with tested shutdown behaviour.'],
    ],
    handover: ['Rack layout and cable schedule', 'Asset list with serial numbers', 'Test results', 'Administrator accounts in your name'],
    fits: 'New offices, branch openings, and server rooms that grew without a plan.',
    related: ['network-management', 'data-backup-recovery'],
  },
  {
    slug: 'network-management',
    name: 'Network management',
    short: 'Switching, routing and Wi-Fi that is monitored, documented and kept up to date.',
    intro:
      'We design and look after the network that joins your offices, servers and people, and find the weak link before users report it.',
    includes: [
      ['LAN and Wi-Fi design', 'Coverage and capacity planned for the number of people and devices you have.'],
      ['Branch connectivity', 'Site-to-site VPN and backup internet links between offices.'],
      ['Monitoring', 'Alerts on link failures, saturation and device health.'],
      ['Configuration control', 'Backed-up configurations and planned firmware updates.'],
    ],
    handover: ['Network diagram', 'IP address and VLAN plan', 'Configuration backups', 'Monitoring access'],
    fits: 'Offices with slow or unreliable connections, and companies linking several sites.',
    related: ['cybersecurity', 'it-infrastructure-setup'],
  },
  {
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    short: 'Firewalls, access control and threat detection matched to the risks you actually face.',
    intro:
      'We close the common ways in first, such as open ports, weak passwords and unpatched systems, then add detection for what gets past.',
    includes: [
      ['Firewall deployment', 'Rules written for your applications, reviewed and documented.'],
      ['Endpoint protection', 'Managed protection on servers, desktops and laptops.'],
      ['Access and encryption', 'Multi-factor sign-in, least-privilege accounts and encrypted connections.'],
      ['Security review', 'A ranked list of weaknesses, with the fix for each one.'],
    ],
    handover: ['Firewall rule set with reasons', 'List of findings and fixes', 'Access rights register', 'Incident contact plan'],
    fits: 'Businesses that hold customer data, take payments, or must answer an audit.',
    related: ['network-management', 'data-backup-recovery'],
  },
  {
    slug: 'cloud-services',
    name: 'Cloud services',
    short: 'Email, storage and computing in the cloud, moved across with a plan to go back.',
    intro:
      'We help you decide what belongs in the cloud and what should stay on your own servers, then move it in stages.',
    includes: [
      ['Email and collaboration', 'Business email, shared files and meetings set up on your own domain.'],
      ['Cloud servers', 'Virtual machines sized to the workload, so you do not pay for idle capacity.'],
      ['Hybrid setup', 'Local servers and cloud services sharing the same sign-in.'],
      ['Migration', 'Staged moves with a tested way back at each step.'],
    ],
    handover: ['Migration plan', 'Cost estimate by service', 'Administrator ownership of every account', 'User guide'],
    fits: 'Teams working from several places, and companies due to replace old servers.',
    related: ['data-backup-recovery', 'it-consulting'],
  },
  {
    slug: 'data-backup-recovery',
    name: 'Data backup and recovery',
    short: 'Backups that are tested by restoring them, not just by checking that they ran.',
    intro:
      'We agree how much data you can afford to lose and how long you can be down, then build the backup around those two answers.',
    includes: [
      ['Backup design', 'Copies on separate media, with one kept away from the main site.'],
      ['Server and database backup', 'Scheduled, encrypted backups of files, virtual machines and databases.'],
      ['Restore testing', 'Practice restores, with the time taken written down.'],
      ['Disaster recovery plan', 'Who does what, in which order, when the main system is lost.'],
    ],
    handover: ['Backup schedule and retention policy', 'Restore test record', 'Written recovery steps', 'Encryption keys held by you'],
    fits: 'Any business that could not work for a day without its files or database.',
    related: ['managed-it-services', 'cloud-services'],
  },
  {
    slug: 'software-development',
    name: 'Software development',
    short: 'Web, mobile and back-office applications built around how your business runs.',
    intro:
      'When off-the-shelf software makes your team work around it, we build the application that fits, and connect it to what you already use.',
    includes: [
      ['Business applications', 'Inventory, billing, HR, approvals and reporting in one web system.'],
      ['Mobile apps', 'Android apps for field staff, sales teams and customers.'],
      ['Integration', 'Links between your accounting, payment, SMS and existing database systems.'],
      ['Maintenance', 'Fixes, updates and new features after launch.'],
    ],
    handover: ['Source code', 'Database design', 'Deployment steps', 'User and administrator guides'],
    fits: 'Companies running key processes on spreadsheets, paper or outdated software.',
    related: ['cloud-services', 'it-consulting'],
  },
  {
    slug: 'managed-it-services',
    name: 'Managed IT services',
    short: 'Ongoing care of servers, networks and computers under one agreement.',
    intro:
      'We take on the routine work of keeping systems healthy, so your own people can spend their time on the business.',
    includes: [
      ['Monitoring', 'Server, storage and network health watched against agreed limits.'],
      ['Patching', 'Operating system and firmware updates in planned maintenance windows.'],
      ['Preventive maintenance', 'Scheduled visits to clean, check and test equipment.'],
      ['Vendor coordination', 'Warranty claims and support cases handled for you.'],
    ],
    handover: ['Service agreement with response times', 'Regular health report', 'Up-to-date asset register', 'Renewal calendar'],
    fits: 'Companies with no IT department, or with a small one that is always firefighting.',
    related: ['help-desk-support', 'network-management'],
  },
  {
    slug: 'help-desk-support',
    name: 'Help desk support',
    short: 'One place for your staff to report a problem and see it through to the fix.',
    intro:
      'Every request is recorded, given a priority and followed until the person who raised it confirms that it works.',
    includes: [
      ['Remote support', 'Most software and account problems solved without a visit.'],
      ['On-site support', 'An engineer at your office when hardware needs hands.'],
      ['User accounts', 'New starters, leavers, passwords and permissions.'],
      ['Request tracking', 'A record of each problem, so repeat faults get a permanent fix.'],
    ],
    handover: ['Support contact for all staff', 'Priority levels and response times', 'Summary of requests', 'List of recurring faults'],
    fits: 'Offices where the same person fixes computers and does another full-time job.',
    related: ['managed-it-services', 'cybersecurity'],
  },
  {
    slug: 'it-consulting',
    name: 'IT consulting',
    short: 'Clear advice on what to buy, what to keep and what to retire.',
    intro:
      'We review what you have, listen to where the business is going, and give you a plan with costs and an order of work.',
    includes: [
      ['IT assessment', 'The age, condition and risk of every main system.'],
      ['Budget planning', 'Costs spread over years, with nothing hidden in renewals.'],
      ['Specification writing', 'Clear technical requirements for quotations and tenders.'],
      ['Project oversight', 'Someone on your side of the table while suppliers deliver.'],
    ],
    handover: ['Assessment report', 'Prioritised roadmap', 'Budget by year', 'Technical specifications'],
    fits: 'Owners and managers facing a large IT purchase or a change of direction.',
    related: ['it-infrastructure-setup', 'cloud-services'],
  },
]

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug)
