export const data = {
  name: { first: 'SUHASINI', last: 'BHOSALE' },
  role: 'Full Stack Web Developer',
  tagline: "Building tomorrow's web, one line at a time.",
  email: 'sonubhosale2006@gmail.com',
  linkedin: 'linkedin.com/in/suhasinibhosale',
  github: 'github.com/suhasini-bhosale',
  summary:
    'Computer Science student with a strong passion for full-stack web development and modern web technologies. From building IoT data pipelines with Raspberry Pi to deploying React-powered web experiences — every project is a story written in code. Currently pursuing B.Tech at REVA University, Bengaluru.',

  skills: [
    {
      icon: '⟨/⟩',
      name: 'Full Stack Dev',
      desc: 'HTML, CSS, JavaScript, React.js, Node.js — end-to-end web applications with modern practices.',
      tags: ['REACT', 'NODE.JS', 'HTML', 'CSS', 'JAVASCRIPT'],
      level: 88,
    },
    {
      icon: '🗄',
      name: 'Databases',
      desc: 'MySQL and MongoDB — relational and NoSQL, schema design, querying, and REST API integration.',
      tags: ['MYSQL', 'MONGODB', 'REST API'],
      level: 80,
    },
    {
      icon: '☁',
      name: 'Cloud & IoT',
      desc: 'AWS cloud computing, Raspberry Pi and Arduino Uno for IoT data collection, Power BI dashboards.',
      tags: ['AWS', 'RASPBERRY PI', 'ARDUINO', 'POWER BI'],
      level: 75,
    },
    {
      icon: '⎇',
      name: 'Version Control',
      desc: 'Git-based workflows, collaborative development, repository management and deployment pipelines.',
      tags: ['GIT', 'GITHUB'],
      level: 85,
    },
  ],

  experience: [
    {
      role: 'IoT Engineer Intern',
      company: 'Dataview Analytics · Remote',
      period: 'NOV 2024 – JAN 2025',
      points: [
        'Developed and tested IoT-based data collection systems using Raspberry Pi and Arduino Uno for real-time environmental monitoring.',
        'Integrated sensors and microcontrollers to collect environmental and device data, enabling automated data logging and analysis.',
        'Built data pipelines to transmit sensor data to cloud or local databases for monitoring and visualization.',
        'Created Power BI dashboards to visualize IoT device data, helping teams monitor performance trends and system metrics.',
        'Collaborated with the development team to debug hardware–software communication issues and improve system reliability.',
      ],
      tools: ['RASPBERRY PI', 'ARDUINO UNO', 'POWER BI', 'IOT SYSTEMS', 'DATA PIPELINES'],
    },
  ],

  projects: [
    {
      num: '01',
      title: 'Hospital Website',
      desc: 'Responsive hospital platform with services display, appointment booking, and patient feedback system — optimized for mobile and tablet.',
      stack: ['HTML', 'CSS', 'JAVASCRIPT', 'REACT.JS'],
      color: 'pv1',
    },
    {
      num: '02',
      title: 'Interior Design Website',
      desc: 'Professional platform for an interior design business, showcasing projects, services, and portfolio with a clean aesthetic interface.',
      stack: ['HTML', 'CSS', 'REACT.JS', 'NODE.JS'],
      color: 'pv2',
    },
  ],

  certs: [
    { year: '2023', title: 'Web Development\n(160 Hours)', issuer: 'B-TREES TECHNOLOGIES' },
    { year: '2024', title: 'Certificate of\nInternship', issuer: 'ARLIG TECHNOLOGIES COMPANY' },
    { year: '2024', title: 'NS3: Network\nSimulator', issuer: 'RESEARCH & EDUCATION · 3 HRS' },
  ],

  education: [
    {
      degree: 'DIPLOMA · COMPUTER SCIENCE',
      school: 'Government Polytechnic College, Karnataka, India',
      detail: '2022 – 2025 · Computer Science and Engineering',
      cgpa: '9.15',
    },
    {
      degree: 'B.TECH · COMPUTER SCIENCE',
      school: 'REVA University, Bengaluru, Karnataka, India',
      detail: '2025 – 2028 · Bachelor of Technology in CSE',
      cgpa: 'REVA',
    },
  ],

  stats: [
    { n: '9.15', l: 'CGPA' },
    { n: '2+', l: 'PROJECTS' },
    { n: '3', l: 'CERTS' },
    { n: 'IoT', l: 'INTERN EXP' },
  ],
}
