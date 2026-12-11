export const PERSONAL_INFO = {
  name: 'Aswanth P',
  handle: 'aswanth@security',
  title: 'Cybersecurity Aspirant | SOC Analyst Enthusiast | Security Researcher',
  location: 'Kozhikode, Kerala, India',
  email: 'aswanthp9645@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aswanthp9645',
  github: 'https://github.com/aswanthheyy',
  medium: 'https://medium.com/@a3wanth',
  targetRoles: [
    'SOC Analyst (L1)',
    'Junior Security Analyst',
    'Cybersecurity Analyst',
    'Penetration Testing Intern',
    'Information Security Intern',
  ],
};

export const HERO_CONTENT = {
  heading: "Hi, I'm Aswanth P.",
  subtitle: 'Exploring Cybersecurity. Understanding Threats. Building Security Skills.',
  supportingText:
    'B.Sc. Physics graduate and OCSP-certified cybersecurity aspirant developing practical skills in web security, network analysis, vulnerability assessment, and SOC fundamentals.',
  terminalBlocks: [
    {
      command: 'whoami',
      output: ['Cybersecurity Aspirant'],
    },
    {
      command: 'focus',
      output: [
        'SOC Fundamentals',
        'Web Application Security',
        'Network Analysis',
      ],
    },
    {
      command: 'status',
      output: ['Learning | Practicing | Improving'],
    },
  ],
};

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a B.Sc. Physics graduate and Offenso Certified Security Professional (OCSP) certificate holder, currently building my foundation in cybersecurity and Security Operations Center concepts.',
    'My background in physics has developed my quantitative analysis, pattern recognition, and first-principles problem-solving abilities.',
    'I enjoy exploring security tools, understanding network behavior, analyzing vulnerabilities, and learning how security teams identify and investigate potential threats.',
    'I continuously improve my skills through practical labs and hands-on cybersecurity exercises.',
  ],
  snapshot: [
    { label: 'Location', value: 'Kozhikode, Kerala, India' },
    { label: 'Education', value: 'B.Sc. Physics (2023–2026)' },
    { label: 'Certification', value: 'OCSP — Offenso Hackers Academy' },
    { label: 'Focus Areas', value: 'SOC Fundamentals, Web Security, Network Analysis' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'tools',
    title: 'Security Tools',
    description: 'Tools studied and practiced across offensive and defensive lab exercises.',
    accent: 'emerald',
    items: [
      { name: 'Burp Suite', detail: 'Proxy, Repeater & Intruder' },
      { name: 'Nmap', detail: 'Network discovery & port scanning' },
      { name: 'Wireshark', detail: 'Packet capture & traffic inspection' },
      { name: 'JADX', detail: 'Android APK decompilation' },
      { name: 'Metasploit (msfconsole)', detail: 'Controlled lab exploitation' },
      { name: 'NetExec (nxc)', detail: 'Network & service enumeration' },
      { name: 'Impacket', detail: 'Network protocol tooling' },
      { name: 'Drozer', detail: 'Dynamic Android security testing' },
    ],
  },
  {
    id: 'domains',
    title: 'Security Domains',
    description: 'Core security disciplines explored through structured training and practice.',
    accent: 'blue',
    items: [
      { name: 'SOC Fundamentals', detail: 'Alert triage & threat concepts' },
      { name: 'Network Scanning', detail: 'Host & service enumeration' },
      { name: 'Web Application Security', detail: 'OWASP vulnerability testing' },
      { name: 'Android Application Security', detail: 'Static & dynamic lab analysis' },
      { name: 'Vulnerability Assessment', detail: 'Identification & documentation' },
      { name: 'Packet and Traffic Analysis', detail: 'Protocol & anomaly inspection' },
      { name: 'Root Cause Analysis', detail: 'Tracing underlying causes' },
    ],
  },
  {
    id: 'protocols',
    title: 'Protocols & Concepts',
    description: 'Networking, identity, and vulnerability concepts practiced in labs.',
    accent: 'emerald',
    items: [
      { name: 'TCP/IP', detail: 'Transport & routing fundamentals' },
      { name: 'DNS', detail: 'Resolution & traffic analysis' },
      { name: 'HTTP/HTTPS', detail: 'Request/response inspection' },
      { name: 'SMB', detail: 'File sharing & enumeration' },
      { name: 'NTLM', detail: 'Windows authentication flows' },
      { name: 'WinRM', detail: 'Remote management protocol' },
      { name: 'Command and Control (C2)', detail: 'Adversary channel concepts' },
      { name: 'OWASP Top 10', detail: 'Standard web risk categories' },
      { name: 'SQL Injection', detail: 'Query manipulation mechanics' },
      { name: 'Cross-Site Scripting', detail: 'Client-side script injection' },
      { name: 'Active Directory Enumeration', detail: 'SMB, NTLM & WinRM labs' },
    ],
  },
  {
    id: 'analytical',
    title: 'Analytical Skills',
    description: 'Problem-solving habits built through physics coursework and diagnostics.',
    accent: 'blue',
    items: [
      { name: 'Quantitative Analysis', detail: 'Data-driven comparison & evaluation' },
      { name: 'Pattern Recognition', detail: 'Identifying deviations from baseline' },
      { name: 'Trend Analysis', detail: 'Spotting recurring technical signals' },
      { name: 'Hypothesis-Driven Troubleshooting', detail: 'Controlled isolate-and-verify testing' },
      { name: 'First-Principles Problem Solving', detail: 'Reasoning from core mechanics' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'portswigger-web-labs',
    badge: 'Hands-On Security Labs',
    title: 'Web Application Security Labs',
    platform: 'PortSwigger Web Security Academy',
    summary:
      'Practiced identifying and investigating common web application vulnerabilities through hands-on security labs.',
    tools: ['Burp Suite', 'Proxy', 'Repeater', 'Intruder'],
    highlights: [
      'SQL Injection',
      'Cross-Site Scripting (XSS)',
      'Cross-Site Request Forgery (CSRF)',
      'Authentication vulnerabilities',
      'HTTP request and response analysis',
      'Security controls and remediation concepts',
    ],
    details: {
      overview:
        'Completed structured hands-on web security labs on PortSwigger Web Security Academy using Burp Suite to intercept traffic, test edge cases in Repeater and Intruder, inspect HTTP request/response anomalies, and understand remediation controls.',
      takeaways: [
        'Analyzed raw HTTP headers, parameters, cookies, and response behaviors to locate logic and validation weaknesses.',
        'Practiced reproducing SQL Injection, XSS, CSRF, and authentication flaws in controlled lab environments.',
        'Reviewed secure coding patterns and defensive controls that mitigate each vulnerability class.',
      ],
      placeholders: {
        screenshots: 'Space reserved for annotated Burp Suite Proxy and Repeater lab screenshots.',
        documentation: 'Space reserved for structured lab notes covering testing steps and remediation.',
        github: 'Repository link will be added once public lab writeups are published.',
      },
    },
  },
  {
    id: 'lifi-audio-project',
    badge: 'B.Sc. Physics Group Project',
    title: 'Wireless Audio Data Communication Using Visible Light (Li-Fi)',
    platform: 'CKG Memorial Govt. College, Perambra (University of Calicut)',
    summary:
      'Collaborated with a five-member team to demonstrate wireless audio transmission using visible light through an LED transmitter and solar panel photodetector.',
    tools: ['LED Transmitter', 'Solar Panel Photodetector', '14-Parameter Trade-off Analysis'],
    highlights: [
      'High-speed light intensity modulation',
      'Line-of-sight communication',
      'Security considerations',
      'Li-Fi versus Wi-Fi comparative analysis',
      '14-parameter comparative trade-off analysis',
      'Hypothesis-driven troubleshooting',
    ],
    details: {
      overview:
        'Worked as part of a five-member undergraduate team under Assistant Professor Jincy Thomas to build and test a visible-light wireless audio link, applying hypothesis-driven troubleshooting and quantitative comparison against RF-based Wi-Fi.',
      takeaways: [
        'Demonstrated wireless audio transmission using modulated visible light and a solar panel photodetector.',
        'Evaluated physical line-of-sight security properties and practical constraints of optical communication.',
        'Compiled a 14-parameter comparative trade-off analysis (Li-Fi vs. Wi-Fi) using quantitative reasoning.',
      ],
      placeholders: {
        screenshots: 'Space reserved for prototype circuit photos, hardware setup, and signal visuals.',
        documentation: 'Space reserved for the B.Sc. Physics report and 14-parameter Li-Fi vs. Wi-Fi matrix.',
        github: 'Documentation link will be added when project files are uploaded.',
      },
    },
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ocsp',
    code: 'OCSP',
    title: 'Offenso Certified Security Professional',
    organization: 'Offenso Hackers Academy',
    description:
      'Certificate course covering offensive and defensive security labs and tools.',
    highlights: [
      'Offensive & Defensive Security Labs',
      'Practical Security Tooling',
      'Vulnerability & Network Fundamentals',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'bsc-physics',
    degree: 'Bachelor of Science (B.Sc.) in Physics',
    institution: 'CKG Memorial Government College, Perambra',
    university: 'University of Calicut',
    duration: '2023–2026',
    cgpa: '6.65',
    highlights: [
      'Developed quantitative analysis, pattern recognition, and first-principles problem-solving foundations.',
      'Completed five-member collaborative physics project on Visible Light Audio Communication (Li-Fi).',
    ],
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
