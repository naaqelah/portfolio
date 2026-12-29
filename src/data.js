/**
 * Every word, number, link and image path on the site lives in this file.
 * Write image paths as 'images/name.jpg', without a slash in front: with one they break on GitHub Pages.
 * The testimonials are FICTIONAL placeholders: replace before launch.
 */

// Set to true once `testimonials` below holds real quotes: brings back the People section and its menu link
export const showPeople = false

export const profile = {
  name: 'Akhna Khoirul Aqila',
  firstName: 'Akhna',
  initial: 'A',
  role: 'UI/UX Designer & Front-End Developer',
  email: 'akhnakhoirul2806@gmail.com',
  whatsapp: '+62 815 1706 2432', // the footer link; leave it empty to hide the link
  location: 'Jakarta, Indonesia', // placeholder
  timeZone: 'Asia/Jakarta',
  portrait: 'images/me.png', // transparent cutout; the hero shows it in black and white
  avatar: 'images/web.jpeg',
}

export const nav = {
  links: [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'toolkit', label: 'Toolkit' },
    ...(showPeople ? [{ id: 'people', label: 'People' }] : []),
    { id: 'contact', label: 'Contact' },
  ],
  cta: "Let's talk",
  menu: 'Menu',
  close: 'Close', 
}

export const hero = {
  words: ['Designer', 'Portfolio'], // also the toggle labels
  intro: ['Designing with purpose', 'Developing with creativity.'],
  status: "Let's Create Something Great",
  stats: [
    { value: '3', label: ' Best UI/UX Projects' },
    { value: '4', label: ' Best Front-End Projects' },
    { value: '∞', label: ' Creative Ideas' },
  ],
  tags: ['Design & Develop', 'Ships every week', 'Crafted with Purpose'],
}

export const work = {
  title: 'Selected work',
  intro: 'A collection of digital experiences, thoughtfully designed and crafted.',
  mobileTitle: ['Six products,', 'sketch to live code.'],
  button: 'Read case study',
  projects: [
    {
      id: 'carevo',
      name: 'Carevo Career Discovery',
      type: 'UI/UX project', // label on the card picture; `metric` below shows in the case study
      summary: 'Helping people discover career opportunities that match their skills and interests.',
      tags: ['Careers', 'Mobile app'],
      metric: { value: 'Career Platform', label: 'Explore your future' },
      image: 'images/project-carevo.webp',
      alt: 'Phone resting on a laptop, showing the Carevo welcome screen with the headline Start Your Career',
      problem: 'Many people struggle to find job opportunities that match their skills and interests. They also have difficulty discovering suitable career paths and showcasing their abilities to potential employers.',
      approach: 'I designed Carevo to simplify the career discovery process, making it easier for users to explore opportunities and find suitable jobs.',
      points: [
        'Created an intuitive onboarding experience.',
        'Designed career exploration and job discovery features.',
        'Organized opportunities based on different career fields.',
      ], // optional bullet list under "What I did"
      result: 'Carevo provides a more accessible and organized experience, helping users explore career options, discover job opportunities, and take the next step toward their professional future.',
      link: 'https://www.behance.net/gallery/260490023/Carevo-Simplifying-the-Career-Journey-for-Students', // optional
    },
    {
      id: 'dayakarya',
      name: 'DAYAKARYA',
      type: 'UI/UX project',
      summary: 'An UMKM empowerment platform designed to help small business owners manage their businesses, calculate production costs, and grow with confidence.',
      tags: ['UMKM', 'Mobile app'],
      metric: { value: 'UMKM Platform', label: 'Grow with confidence' },
      image: 'images/dayakarya.png',
      focus: 'center 28%',
      alt: 'Hand holding a phone with the Dayakarya welcome screen, seen from above',
      problem: 'Many small business owners struggle to calculate their Cost of Goods Sold (HPP) accurately and manage their business finances. As a result, setting the right selling price and monitoring business performance becomes challenging.',
      approach: 'I designed DAYAKARYA as an integrated platform to simplify business management for UMKM owners.',
      points: [
        'Designed an easy-to-use HPP calculator.',
        'Created a financial dashboard to monitor income, expenses, and profit.',
        'Added product, raw material, and inventory management.',
        'Provided business learning resources and guidance.',
        'Designed a clean and user-friendly mobile interface.',
      ],
      result: 'DAYAKARYA provides a more organized way for UMKM owners to calculate production costs, monitor business finances, and make better business decisions.',
      benefits: [
        'More accurate HPP calculations.',
        'Organized business finances.',
        'Better-informed business decisions.',
      ], // optional "Key benefits" list under "What changed"
      link: 'https://www.behance.net/gallery/260528887/Dayakarya-MSME-Mobile-App-Design',
    },
    {
      id: 'remindoo',
      name: 'Remindoo Productivity App',
      type: 'UI/UX project',
      summary: 'A mobile productivity app designed to help users organize daily tasks, manage projects, and stay on top of their schedules.',
      tags: ['Productivity', 'Mobile app'],
      metric: { value: 'All-in-One', label: 'Productivity Workspace' },
      image: 'images/project-remindoo.webp',
      focus: 'center 26%', // optional: which part of the picture stays visible when it is cropped
      alt: 'Five phones on a blue background showing Remindoo sign-up, home, tasks, calendar and settings screens',
      problem: 'Managing multiple tasks, personal projects, and daily schedules can become overwhelming. Users often struggle to keep track of deadlines, organize priorities, and monitor their progress across different activities.',
      approach: 'I designed Remindoo as an all-in-one productivity platform to make task and schedule management easier.',
      points: [
        'Created a unified dashboard to organize projects and tasks.',
        'Designed a smart schedule and calendar with daily and monthly views.',
        'Added task management with sub-tasks and progress tracking.',
        'Developed a reminder system to help users stay on schedule.',
        'Designed a clean interface with clear navigation and visual hierarchy.',
      ],
      result: 'Remindoo provides a more structured way to manage daily activities, helping users keep track of tasks, organize projects, and plan their schedules in one place.',
      link: 'https://www.behance.net/gallery/260533603/Remindoo-Productivity-Reminder-App',
    },
    {
      id: 'blossom',
      name: 'Blossom by Nana',
      type: 'Front-end website',
      summary: 'A floral shopping experience designed to make every moment more beautiful.',
      tags: ['E-commerce'],
      metric: { value: '100%', label: 'Floral-inspired shopping experience' },
      image: 'images/project-blossom.webp',
      cardImage: 'images/project-blossom-card.webp', // optional: a tighter crop for the card
      focus: 'center 15%',
      alt: 'Laptop held up by white cords, showing the Blossom by Nana home page with a pink lily',
      problem: 'Finding the perfect bouquet for meaningful moments can be overwhelming, especially when customers struggle to discover beautiful arrangements that match their preferences and occasions.',
      approach: 'I designed Blossom by Nana, an elegant floral e-commerce website that showcases curated flower arrangements, simplifies product discovery, and provides a seamless shopping experience.',
      result: 'Blossom by Nana brings floral collections, easy browsing, and a convenient checkout experience together, making it easier for customers to find and share the beauty of flowers.',
      link: 'https://naaqelah.github.io/flower-shop/',
      linkLabel: 'Visit website', // optional: replaces "View on Behance"
    },
    {
      id: 'nabank',
      name: 'NaBank — Digital Banking Website Design',
      short: 'NaBank', // optional: a shorter name for the side list and footer
      type: 'Front-end website',
      summary: 'A modern banking website designed to make financial services simple, secure, and accessible.',
      tags: ['Finance', 'Banking', 'Web Design', 'UI/UX Design'],
      metric: { value: 'Simple. Transparent. Secure.' },
      image: 'images/project-nabank.webp',
      focus: 'center 22%',
      alt: 'Laptop on a dark metal surface showing the NaBank home page with the headline Banking Solution',
      problem: 'Traditional banking experiences can often feel complicated and overwhelming, making it difficult for users to navigate financial services and access essential banking information.',
      approach: 'I designed NaBank, a modern digital banking website with intuitive navigation, a clean interface, and a structured layout to make banking services easier to explore and understand.',
      result: 'NaBank transforms complex banking information into a more accessible and user-friendly digital experience, helping users navigate financial services with greater clarity and confidence.',
      link: 'https://naaqelah.github.io/NaBank---Digital-Banking-Loan-Management-Platform/',
      linkLabel: 'Visit website',
    },
    {
      id: 'nestora',
      name: 'Nestora',
      type: 'Front-end website',
      summary: 'A furniture and home living store that brings comfort, warmth, and function to every corner of the home.',
      tags: ['Furniture'],
      metric: { value: '8', label: 'Shopping categories' },
      image: 'images/project-nestora.webp',
      focus: '10% 50%',
      alt: 'Nestora furniture store shown on a laptop and a phone, with the headline Inspired by Nature, Made for You',
      problem: 'Choosing furniture online is difficult. Shoppers need to picture each piece in their own home, and they want clear answers about delivery, payment, and returns before they order.',
      approach: 'I designed Nestora, a furniture and home living website with a calm, natural look. Shoppers can browse by category, explore signature collections, save pieces to a wishlist, and add them to a cart.',
      result: 'Nestora brings collections, product categories, and answers about shipping, payment, and returns into one store, making it easier for shoppers to find furniture that fits their home.',
      link: 'https://nestora.web.id/',
      linkLabel: 'Visit website',
    },
  ],
  // The teaser card after the last project. Set to null to hide it.
  comingSoon: {
    id: 'coming-soon',
    word: 'Soon', // the big moving letters
    name: 'Something exciting is on the way',
    short: 'Coming soon',
    type: 'Coming soon',
    summary: 'My next project is taking shape. Come back soon to see it first.',
    tags: ['New project'],
    button: 'Stay in touch', // goes to the contact section
  },
}

export const caseStudy = { problem: 'The problem', approach: 'What I did', result: 'What changed', benefits: 'Key benefits', link: 'View on Behance', close: 'Close' }

export const experience = {
  title: ["Where I've competed,", 'and how it went.'],
  labels: { result: 'Result', competition: 'Competition', date: 'Date', category: 'Category', organizer: 'Organizer' },
  // newest first; `initials` shows in a black tile, or add logo: 'logos/file.svg' to use a real logo
  entries: [
    {
      name: 'UX Day', initials: 'UX', result: 'Finalist',
      competition: 'UX Day 2026 (Ilkom Week UX Design Competition)',
      date: 'Final 21–23, results 24 September 2026',
      category: 'UX design',
      organizer: 'Bachelor of Information Science Program, UPN "Veteran" Jakarta',
    },
    {
      name: 'IT FEST', initials: 'IT', result: 'Participant',
      competition: 'IT FEST 2026, UI/UX Design Competition',
      date: 'September 2026',
      category: 'UI/UX design',
      organizer: 'Informatics Engineering Student Association, Universitas Ngudi Waluyo',
    },
    {
      name: 'FIT Competition', initials: 'FIT', result: 'Participant',
      competition: 'FIT Competition 2026',
      date: '7–9 July 2026',
      category: 'Data science (machine learning)',
      organizer: 'Faculty of Information Technology, Universitas Kristen Satya Wacana (UKSW)',
    },
    {
      name: 'IDEX', initials: 'ID', result: 'Winner',
      competition: 'IDEX 2026 (Identity Experience), UI/UX Web Design Competition',
      date: '8 June 2026',
      category: 'UI/UX web design',
      organizer: 'HIMASI & HIMATIKA, Universitas Trilogi',
    },
  ],
}

// The running row under the competitions. width/height: the picture's own size.
export const certificates = {
  title: ["What I've studied,", 'with certificates.'],
  items: [
    { name: 'Applied Data Science with Microsoft Fabric', issuer: 'Dicoding', date: '23 February 2026', image: 'images/certificate-1.webp', width: 1131, height: 800 },
    { name: 'Brand Identity Design', issuer: 'MySkill', date: '21 February 2026', image: 'images/certificate-2.webp', width: 1422, height: 800 },
    { name: 'Web Development Series 13.0', issuer: 'dibimbing', date: '23–24 February 2026', image: 'images/certificate-3.webp', width: 1121, height: 800 },
    { name: 'UI/UX Free Class', issuer: 'dibimbing', date: '5–6 March 2026', image: 'images/certificate-4.webp', width: 1121, height: 800 },
    { name: 'Web Programming Basics', issuer: 'Dicoding', date: '25 February 2026', image: 'images/certificate-5.webp', width: 1131, height: 800 },
  ],
}

export const toolkit = {
  title: ['My toolkit,', 'from first sketch to deploy.'],
  center: ['tools.', 'Zero handoffs.'], // the number in front is counted from the list
  tools: [
    { name: 'Figma', icon: 'figma', kind: 'Design', note: 'Every screen, flow and prototype starts here.' },
    { name: 'React', icon: 'react', kind: 'Front end', note: 'Components for everything I ship.' },
    { name: 'TypeScript', icon: 'typescript', kind: 'Language', note: 'Catches my mistakes before users do.' },
    { name: 'Tailwind CSS', icon: 'tailwindcss', kind: 'Styling', note: 'Design tokens, straight in the markup.' },
    { name: 'Next.js', icon: 'nextjs', kind: 'Framework', note: 'Product sites and dashboards that load fast.' },
    { name: 'VS Code', icon: 'vscode', kind: 'Editor', note: 'Open all day, right next to Figma.' },
    { name: 'Git', icon: 'git', kind: 'Version control', note: 'Every design change lives in a commit.' },
    { name: 'GitHub', icon: 'github', kind: 'Collaboration', note: 'Where I review code and open pull requests.' },
    { name: 'Node.js', icon: 'nodejs', kind: 'Runtime', note: 'Small scripts and prototype servers.' },
    { name: 'Firebase', icon: 'firebase', kind: 'Backend', note: 'Real data in prototypes within a day.' },
    { name: 'Docker', icon: 'docker', kind: 'Infrastructure', note: 'The same setup on every machine.' },
    { name: 'Three.js', icon: 'threejs', kind: '3D', note: 'For the moments that need depth.' },
    { name: 'Vite', icon: 'vitejs', kind: 'Build tool', note: 'Instant feedback while I build.' },
    { name: 'Storybook', icon: 'storybook', kind: 'Documentation', note: 'Every component, in every state.' },
    { name: 'Notion', icon: 'notion', kind: 'Writing', note: 'Research notes, briefs and decisions.' },
    { name: 'Jira', icon: 'jira', kind: 'Planning', note: 'Keeps design and engineering on one list.' },
  ],
}

/**
 * pin and rest are percentages of the map: pin = the city, rest = where the small card settles.
 */
export const testimonials = {
  title: ['Trusted by teams', 'in {count} cities.'],
  intro: 'Notes from people I shipped with, pinned where they work.',
  map: 'images/world-dots.webp',
  people: [
    { name: 'Marisol Vega', role: 'Product Manager, Warung Go', city: 'San Francisco', photo: 'images/person-1.webp', tilt: -5, pin: [12.7, 30], rest: [8, 70], quote: 'Akhna turns a messy brief into one clear screen faster than anyone I know.' },
    { name: 'Theo Lindqvist', role: 'Head of Design, Rawi', city: 'Toronto', photo: 'images/person-2.webp', tilt: 4, pin: [24.7, 25.6], rest: [21, 80], quote: 'The Figma file reads like a spec, and the React reads like the Figma file.' },
    { name: 'Imogen Hartley', role: 'UX Researcher, Klinika', city: 'London', photo: 'images/person-3.webp', tilt: -4, pin: [46.9, 19.8], rest: [40, 62], quote: 'Akhna joins every user call, and it shows in each flow we release.' },
    { name: 'Omar Bello', role: 'Engineering Manager, Rawi', city: 'Dubai', photo: 'images/person-4.webp', tilt: 5, pin: [62.4, 39.4], rest: [64, 80], quote: 'I got a pull request instead of a ticket. We shipped two sprints early.' },
    { name: 'Raka Wijaya', role: 'Head of Product, Sagara', city: 'Jakarta', photo: 'images/person-5.webp', tilt: -5, pin: [76.8, 62.9], rest: [77, 94], quote: 'Sign-up was our worst number. Three months later it was our best one.' },
    { name: 'Noa Tanabe', role: 'Studio Lead, Lintas', city: 'Tokyo', photo: 'images/person-6.webp', tilt: 4, pin: [85.9, 31.6], rest: [93, 68], quote: 'Even as an intern, Akhna asked better questions than most of our seniors.' },
  ],
}

export const contact = {
  title: ['Have something to build?', "Let's make it real."],
  primary: { label: 'Email Akhna', href: `mailto:${profile.email}?subject=${encodeURIComponent('A project for you')}` },
  secondary: { label: 'Book a 20-minute call', href: `mailto:${profile.email}?subject=${encodeURIComponent('A 20-minute call')}` },
  note: 'Open to product work from March 2027, in Jakarta or remote. I reply within a day.',
}

export const footer = {
  columns: [
    { title: 'Work', links: work.projects.slice(0, 4).map((p) => ({ label: p.short ?? p.name, project: p.id })) },
    {
      title: 'Elsewhere',
      links: [
        // placeholders: point these at your own profiles
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akhnakhoirulaqila/' },
        { label: 'Instagram', href: 'https://www.instagram.com/naaqelah?knvt=MTdjdmo0MWxhNzBwYw==/' },
        { label: 'Behance', href: 'https://www.behance.net/akhnakhoirul/' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Email', href: contact.primary.href },
        // wa.me needs the country code: 0812... becomes 62812...
        ...(profile.whatsapp ? [{ label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp.replace(/\D/g, '').replace(/^0/, '62')}` }] : []),
      ],
    },
  ],
}
