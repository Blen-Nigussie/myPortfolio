import {
  mobile,
  backend,
  creator,
  web,
  html,
  css,
  javascript,
  typescript,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  threejs,
  python,
  ml,
  dotnet,
  angular,
  n8n,
  git,
  figma,
  carrent,
  comingsoon,
  recipe,
  eheteCover,
} from "../assets";

const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#hero',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#experience',
  },
  {
    id: 4,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 5,
    name: 'Certificates',
    href: '#certificates',
  },
  {
    id: 6,
    name: 'Contact',
    href: '#contact',
  },
];
const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];
const services = [
  {
    title: "AI & ML Developer",
    description: "Python-based machine learning and ethical AI solutions built for real-world impact.",
    icon: web,
  },
  {
    title: "React & Angular Developer",
    description: "Fast, responsive, and accessible front-end interfaces with modern TypeScript frameworks.",
    icon: mobile,
  },
  {
    title: ".NET & Node.js Developer",
    description: "Scalable REST APIs, backend systems, and database integrations with Supabase & MongoDB.",
    icon: backend,
  },
  {
    title: "Automation & UI/UX",
    description: "n8n workflow automations paired with clean, user-centred Figma designs.",
    icon: creator,
  },
];
const counterItems = [
  { value: 2, suffix: "+", label: "Years of Experience" },
  { value: 10, suffix: "+", label: "Completed Projects" },
];
const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];
const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Angular",
    icon: angular,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: ".NET",
    icon: dotnet,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "AI & ML",
    icon: ml,
  },
  {
    name: "n8n Automation",
    icon: n8n,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three.js",
    icon: threejs,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Figma",
    icon: figma,
  },
];
const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];
const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];
const expCards = [
  {
    content: ".NET, Angular & Automation",
    imgPath: "/images/raras-logo.png",
    logoPath: "/images/raras-icon.png",
    lightLogo: true,
    title: "Software Developer",
    company: "Raras Technologies",
    date: "June 2026 - Present (6 months)",
    responsibilities: [
      "Developing and maintaining full-stack applications using .NET and Angular.",
      "Building workflow automations using n8n to streamline business processes.",
    ],
  },
];

const studyCards = [
  {
    content: "AI & Python, Full Stack Development & UI/UX Design",
    imgPath: "/images/ai-python-badge.svg",
    badges: [
      { src: "/images/ai-python-badge.svg", label: "AI & Python" },
      { src: "/images/fullstack-badge.svg", label: "Full Stack" },
      { src: "/images/uiux-badge.svg", label: "UI/UX" },
    ],
    logoPath: "/images/aau-icon.svg",
    title: "Software, AI & Design Studies",
    company: "Addis Ababa University",
    date: "June 2024 - Present",
    courses: [
      "Artificial Intelligence & Machine Learning",
      "Python Programming",
      "Full Stack Web Development (Node.js & React)",
      "UI/UX Design & Prototyping (Figma)",
      "Data Structures & Databases",
    ],
    responsibilities: [
      "Studying Artificial Intelligence, Python programming, and core software engineering as a student at Addis Ababa University.",
      "Building hands-on AI, machine learning, and full-stack web projects with Node.js, React, and REST APIs.",
      "Designing responsive, accessible, user-centered interfaces, wireframes, and high-fidelity prototypes in Figma.",
    ],
  },
];
const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const socialImgs = [
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    link: "https://www.linkedin.com/public-profile/settings/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3Bh3DxjW0hRPen9mgBWoVDIg%3D%3D",
  },
  {
    name: "github",
    imgPath: "/images/github.png",
    link: "https://github.com/Blen-Nigussie",
  },
  {
    name: "insta",
    imgPath: "/images/insta.png",
    link: "https://www.instagram.com/yewbdar.8546104/",
  },
];
const projects = [
  {
    name: "Ehete — GBV Reporting & Support",
    description:
      "Safety-first platform for reporting gender-based violence and connecting survivors with verified support. Features a disguised survivor app with discreet escape tools, a staff service portal for verification and case analytics, and a Supabase backend.",
    tags: [
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "safety-tech",
        color: "pink-text-gradient",
      },
    ],
    image: eheteCover,
    live_link: "https://gbv-project.vercel.app/",
    source_code_link: "",
    video_link: "",
    details: [
      {
        heading: "Survivor App (Ehete)",
        items: [
          "Shake to hide: shaking the phone hard closes Ehete and brings back the disguise.",
          "Face down to hide: turning the phone face down does the same.",
          "Fake incoming call: rings so she has a reason to leave the room — set up inside Ehete or by holding the disguise app's title for 1 second.",
          "Buzz codes: phone vibrates to confirm actions without looking at the screen.",
          "Practice mode: try the safety moves safely without triggering real actions.",
          "Talk to someone: vetted volunteer listeners, counsellors, and lawyers she can call.",
          "Send my location: shares a map link via WhatsApp, Telegram, or SMS.",
          "Stay safe — unsafe places: shows places with 5 or more verified reports.",
          "Stay safe — convicted by a court: searchable list of court-convicted offenders.",
          "Help warn other women: optional step to add where the assault happened.",
          "Voice input fix: clears the text box properly after sending.",
        ],
      },
      {
        heading: "Service Portal (Staff)",
        items: [
          "Sidebar navigation replacing the top bar.",
          "Volunteer sign-up: public page where anyone can offer to help.",
          "Volunteer review: staff approve volunteers before survivors can see them.",
          "Verify a sexual assault: a nurse marks a case as verified after examination.",
          "Verified SA reports: counts and a monthly chart with no names and small numbers hidden.",
          "Place warnings table: shows the warnings surfaced to women in the app.",
          "Court convictions: one lawyer adds an entry, a second verifies and publishes it, and any lawyer can remove it.",
        ],
      },
      {
        heading: "Database (Supabase)",
        items: [
          "Three migrations: volunteers, SA verifications, and warnings with court convictions.",
          "Sample data included in the seed file for demos.",
        ],
      },
    ],
  },
  {
    name: "Story Teller",
    description:
      "Web-based platform that allows users to read, listen to, and share their own stories, creating an interactive and engaging storytelling experience for all.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    live_link: "https://storytellerb.netlify.app/",
    source_code_link: "",
    video_link: "",
  },
  {
    name: "Enbla recipe sharing",
    description:
      "Web application that enables users to Get Recipes, Add there own recipes, and give the whole access to their recipes",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: recipe,
    source_code_link: "https://github.com/Blen-Nigussie/Recipe-sharing-app",
    video_link: "https://drive.google.com/file/d/1zPuPigV3dQcrXsT5EmdSf1gzwy1yhlit/view",
  },
  {
    name: ".NET & Angular Project",
    description:
      "Full-stack web application built with .NET and Angular. Details, screenshots, and links coming soon.",
    tags: [
      {
        name: "dotnet",
        color: "blue-text-gradient",
      },
      {
        name: "angular",
        color: "pink-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
    ],
    image: comingsoon,
    source_code_link: "",
    video_link: "",
  },
];

// Add your certificates and hackathon awards below.
// Save certificate images in public/images/certificates/ and reference them like "/images/certificates/my-cert.png".
const certificates = [
  {
    title: "BRUH-Enat Women's Tech Innovation Hackathon 2026",
    issuer: "BRUH-Enat, ALX Ethiopia, UN Women Ethiopia, Enat Bank & MInT",
    date: "December 2026",
    type: "hackathon",
    image: "/images/certificates/bruh-enat-hackathon-2026.png",
    credentialUrl: "/images/certificates/bruh-enat-hackathon-2026.pdf",
    description:
      "Participated in the BRUH-Enat Women's Tech Innovation Hackathon 2026 (Dec 5 & 12, 2026), designing trauma-informed, survivor-centred digital protection solutions to address gender-based violence in Ethiopia using ethical AI and collaborative execution.",
    skills: ["Ethical AI", "Survivor-Centred Design", "GBV Safety Tech", "Collaboration"],
  },
  {
    title: "Data Analysis Fundamentals",
    issuer: "Udacity · 5 Million Ethiopian Coders (MInT)",
    date: "September 6, 2024",
    type: "certificate",
    image: "/images/certificates/data-analysis-fundamentals.svg",
    credentialUrl: "https://www.udacity.com/certificate/e/9111cbca-4e64-11ef-bad1-ab50afd95bf3",
    description:
      "Verified Certificate of Nanodegree Program Completion covering data analysis workflows, data wrangling, and interpreting datasets.",
    skills: ["Data Analysis", "Data Wrangling", "Analytics"],
  },
  {
    title: "Android Developer Fundamentals",
    issuer: "Udacity · 5 Million Ethiopian Coders (MInT)",
    date: "September 3, 2024",
    type: "certificate",
    image: "/images/certificates/android-developer-fundamentals.svg",
    credentialUrl: "https://www.udacity.com/certificate/e/a58e9b76-4d26-11ef-9a2b-3ba7a2363ff3",
    description:
      "Verified Certificate of Nanodegree Program Completion covering Android app architecture, UI layouts, and mobile development fundamentals.",
    skills: ["Android", "Mobile Development", "UI Layouts"],
  },
  {
    title: "Programming Fundamentals",
    issuer: "Udacity · 5 Million Ethiopian Coders (MInT)",
    date: "August 22, 2024",
    type: "certificate",
    image: "/images/certificates/programming-fundamentals.svg",
    credentialUrl: "https://www.udacity.com/certificate/e/1a5c9ada-4b41-11ef-b306-dbc3f86c9872",
    description:
      "Verified Certificate of Nanodegree Program Completion covering core programming concepts, problem-solving, and web/software foundations.",
    skills: ["Programming", "Problem Solving", "Web Foundations"],
  },
];

export {
  words,
  technologies,
  projects,
  abilities,
  counterItems,
  expCards,
  studyCards,
  expLogos,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
  services,
  certificates,
};
