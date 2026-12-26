// All portfolio content lives here. Edit this file to update the site.

export const person = {
  name: 'Akash Vishwakarma',
  short: 'Akash',
  email: 'avi@akashvishwakarma.com',
  place: 'Ghaziabad, India',
  intro:
    'I’m Akash Vishwakarma, a computer science student at ABES Engineering College in Ghaziabad. I build full-stack React apps, share the process in public, and I’m open to a web development internship or a freelance website project.',
  // Home page hero. Work only, no college: `intro` above stays as the résumé summary.
  pitch:
    'I’m Akash Vishwakarma. I design, build and deploy web apps end to end, from sign-in and dashboards to the server behind them. They’re live, so try them below.',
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
  { name: 'DailyMind', what: 'Turns shared messages into tasks and reminders. Site live, Android app in testing', stack: 'Kotlin, Android, AI', status: 'Live', href: 'https://dailymind.akashvishwakarma.com' },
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

// Skills strip. `icon` is a Simple Icons slug ("si:…") or a Gravity UI icon ("g:…").
// `site: true` marks what this portfolio itself is built with.
export type Skill = { name: string; icon: string; site?: boolean };
export const skills: Skill[] = [
  { name: 'HTML', icon: 'si:Html5' },
  { name: 'CSS', icon: 'si:Css' },
  { name: 'JavaScript', icon: 'si:Javascript' },
  { name: 'TypeScript', icon: 'si:Typescript', site: true },
  { name: 'React', icon: 'si:React', site: true },
  { name: 'Node.js', icon: 'si:Nodedotjs' },
  { name: 'REST APIs', icon: 'g:api' },
  { name: 'Tailwind CSS', icon: 'si:Tailwindcss', site: true },
  { name: 'Astro', icon: 'si:Astro', site: true },
  { name: 'GSAP', icon: 'si:Gsap', site: true },
  { name: 'Git', icon: 'si:Git', site: true },
  { name: 'GitHub', icon: 'si:Github', site: true },
  { name: 'Figma', icon: 'si:Figma' },
  { name: 'Vercel', icon: 'si:Vercel' },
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
    caption: 'The hero card is a small working preview of the product: tags, a done state and a progress figure',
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
    caption: 'Instead of a diagram, a monospaced log shows what the product does, line by line',
  },
  {
    id: 'dailymind',
    name: 'DailyMind',
    lede: 'Share a WhatsApp chat, an email or a notice, and DailyMind finds the tasks, deadlines and meetings in it. You review each one, and it reminds you on time.',
    facts: [
      { label: 'Inside the app', value: 'AI suggestions you add, edit or dismiss, on-time reminders and a morning plan' },
      { label: 'Understands', value: 'Everyday dates like “next Friday” and Hinglish like “kal 3 baje”' },
      { label: 'Built with', value: 'Kotlin, Android, AI' },
    ],
    status: 'Live · app in testing',
    live: 'https://dailymind.akashvishwakarma.com',
    source: 'https://github.com/avi7yt/DailyMindApp',
    fullAlt: 'DailyMind website: the headline “Turn messages into tasks and reminders” above a WhatsApp group chat and the tasks DailyMind suggests from it.',
    detailAlt: 'Close-up of DailyMind’s review step: two suggested items, a task due Friday at 5 PM and an exam event flagged “Check: no year given”, each with Add, Edit and Dismiss.',
    caption: 'The AI only suggests. Every item waits for Add, Edit or Dismiss, and unclear dates get a warning',
  },
] as const;
