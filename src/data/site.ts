// All portfolio content lives here. Edit this file to update the site.

export const person = {
  name: 'Akash Vishwakarma',
  short: 'Avi',
  email: 'avi@akashvishwakarma.com',
  place: 'Ghaziabad, India',
  intro:
    'I’m Akash Vishwakarma, a computer science student at ABES Engineering College in Ghaziabad. I build full-stack React apps, share the process in public, and I’m open to a web development internship or a freelance website project.',
  resume: '/resume',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/avi7yt' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/avi-vishwakarma-b75350352' },
  { label: 'Instagram', href: 'https://www.instagram.com/avi7yt/' },
  { label: 'Résumé', href: person.resume },
];

export type Status = 'Live' | 'In progress' | 'Practice' | 'Delivered';

export const projectIndex: { name: string; what: string; stack: string; status: Status; href?: string }[] = [
  { name: 'Flowdo', what: 'Task manager with auth and dashboard', stack: 'React, Node.js', status: 'Live', href: 'https://flowdo-nine.vercel.app' },
  { name: 'Pulsar', what: 'Landing page for a fictional startup', stack: 'React, TypeScript', status: 'Live', href: 'https://pulsar-landing-page-pied.vercel.app/' },
  { name: 'DailyMind', what: 'Android app that turns shared messages into tasks and reminders, in testing', stack: 'Android, AI', status: 'In progress', href: 'https://dailymind.akashvishwakarma.com' },
  { name: 'ExamSetu', what: 'Exam preparation platform with study tools', stack: 'React, Node.js, MongoDB', status: 'In progress' },
  { name: 'Weather app', what: 'Live weather from a public API', stack: 'JavaScript, CSS', status: 'Practice' },
  { name: 'Quiz app', what: 'Timed quiz with scores and categories', stack: 'JavaScript, HTML, CSS', status: 'Practice' },
  { name: 'Task manager', what: 'Add, delete and toggle tasks, saved in local storage', stack: 'JavaScript, HTML, CSS', status: 'Practice' },
  { name: 'Interface studies', what: 'Netflix, Flipkart, Amazon and Lenskart pages rebuilt to learn layout', stack: 'HTML, CSS', status: 'Practice' },
  { name: 'WordPress sites', what: 'Custom themes, plugins and SEO setup', stack: 'WordPress, Elementor', status: 'Delivered' },
];

export const education = [
  { label: 'Studying', value: 'B.Tech, Computer Science · ABES Engineering College, Ghaziabad · 2025–2029' },
  { label: 'University', value: 'Dr. A.P.J. Abdul Kalam Technical University' },
  { label: 'Looking for', value: 'A web development internship, or freelance website projects' },
];

export const tools = [
  { group: 'Every day', items: 'HTML, CSS, JavaScript, Tailwind CSS, Bootstrap, WordPress' },
  { group: 'In projects now', items: 'React, React Router, TypeScript, Node.js, Framer Motion' },
  { group: 'Tools', items: 'Git, GitHub, VS Code, Figma, Vercel' },
  { group: 'Learning', items: 'AI and machine learning' },
];

export const featured = [
  {
    id: 'flowdo',
    name: 'Flowdo',
    lede: 'A full-stack task manager with its own marketing site, sign-in, and a dashboard in the style of Notion and Linear.',
    facts: [
      { label: 'Inside the app', value: 'Tasks, calendar, analytics, history, profile and settings' },
      { label: 'Sign-in', value: 'JWT authentication' },
      { label: 'Built with', value: 'React, React Router, Tailwind CSS, Node.js' },
    ],
    live: 'https://flowdo-nine.vercel.app',
    source: 'https://github.com/avi7yt/Flowdo',
    fullAlt: 'Flowdo landing page: the headline “Organize your life. One task at a time.” next to a card listing today’s three tasks and 82% weekly completion.',
    detailAlt: 'Close-up of Flowdo’s task card: a completed task struck through, two open tasks with category tags, and a weekly completion bar at 82%.',
    caption: 'The hero card is a small working preview of the product: tags, a done state and a progress figure.',
  },
  {
    id: 'pulsar',
    name: 'Pulsar',
    lede: 'A landing page for a made-up real-time infrastructure startup, written to practise product copy and scroll-triggered motion.',
    facts: [
      { label: 'Built with', value: 'React 18, TypeScript, Vite, Framer Motion' },
      { label: 'Note', value: 'Pulsar is fictional. The page is a design and build exercise.' },
    ],
    live: 'https://pulsar-landing-page-pied.vercel.app/',
    source: 'https://github.com/avi7yt/Pulsar-Landing-Page',
    fullAlt: 'Pulsar landing page: the headline “Ship real-time. Skip the plumbing.” next to a terminal panel showing an event broadcast to three edge regions.',
    detailAlt: 'Close-up of Pulsar’s terminal panel: an order event received and broadcast to three clients in 9, 14 and 22 milliseconds.',
    caption: 'Instead of a diagram, a monospaced log shows what the product does, line by line.',
  },
] as const;
