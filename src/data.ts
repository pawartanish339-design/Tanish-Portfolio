export type Project = { number: string; title: string; category: string; description: string; detail: string; stack: string[]; live?: string; github?: string; featured?: boolean; image?: string };
export const projects: Project[] = [
 {number:'01',title:'Resume Match Engine',category:'AI-ASSISTED PRODUCT',description:'A more thoughtful way to understand the match between a resume and a job description.',detail:'Extracts structured resume information and provides actionable feedback. AI assists extraction; the final compatibility score is calculated deterministically.',stack:['Next.js','TypeScript','Supabase','Gemini API'],live:'https://resume-intelligence-a077vj0aw-tan-tan2.vercel.app/',featured:true},
 {number:'02',title:'Krishi Bazaar',category:'AGRICULTURE · MARKETPLACE',description:'A marketplace connecting farmers with customers, wholesalers, and retailers.',detail:'Developed in connection with an IIT Ropar and Indira College programme, bringing agricultural commerce and market information together.',stack:['Next.js 14','React 18','Tailwind CSS','Node.js','Express / Route Handlers','MongoDB','Mongoose','JWT / NextAuth','Zustand','Zod','data.gov.in API'],live:'https://krishi-bazar-project.vercel.app/',github:'https://github.com/pawartanish339-design/Krishi_Bazar_Project',featured:true},
 {number:'03',title:'WeSite — Bookmark Platform',category:'COLLEGE TEAM PROJECT',description:'A modern bookmark platform for saving, organizing, and finding useful websites.',detail:'A Finder-inspired experience with nested folders, search, and bookmark management. Built as a college team project.',stack:['Next.js','Tailwind CSS','MongoDB','Mongoose'],live:'https://wesite-project.vercel.app/',github:'https://github.com/pawartanish339-design/Wesite_Project'},
 {number:'04',title:'Jarvis',category:'PERSONAL PROJECT',description:'A Python-based personal AI assistant project.',detail:'An exploration of building a personal assistant with Python. Source code is private.',stack:['Python','AI assistant']},
 {number:'05',title:'Portfolio Website',category:'DESIGN · DEVELOPMENT',description:'A home for my work, learning, and the ideas I want to build next.',detail:'Designed as a lightweight, accessible frontend with an emphasis on clear technical storytelling.',stack:['React','TypeScript','CSS'],github:'https://github.com/pawartanish339-design/Tanish-Portfolio'}
];
export type CertificateCourse = { title:string; asset?:string; verification?:string };
export type Certificate = { title:string; issuer:string; platform?:string; category:'Technical'|'AI & Data'|'Other'; date?:string; asset?:string; verification?:string; courses?:CertificateCourse[] };
// Add an asset path (e.g. /certificates/c-programming.pdf) and optional verification URL when supplied.
// A certificate carrying `courses` is a grouped specialization: the parent credential plus one entry
// per constituent course. The gallery counts it once. See public/certificates/README.md for the
// exact file names expected in the asset slots.
export const certificates: Certificate[] = [
 {title:'Machine Learning Specialization',issuer:'Stanford University · DeepLearning.AI',platform:'Coursera',category:'AI & Data',date:'28 December 2026',courses:[
  {title:'Supervised Machine Learning: Regression and Classification'},
  {title:'Advanced Learning Algorithms'},
  {title:'Unsupervised Learning, Recommenders, Reinforcement Learning'}
 ]},
 {title:'C Programming Course for Beginners',issuer:'ScholarHat',category:'Technical'},
 {title:'Getting Started with Generative AI',issuer:'IBM SkillsBuild',category:'AI & Data'},
 {title:'AI Literacy',issuer:'IBM SkillsBuild',category:'AI & Data'},
 {title:'AI for Rural Empowerment: Responsible AI & AgriTech Skills Development',issuer:'IIT Ropar / Hub-AWaDH',category:'AI & Data',date:'1–25 April 2026'},
 {title:'Introduction to Statistics',issuer:'Wolfram U',category:'AI & Data'},
 {title:'Engineering Mathematics',issuer:'GATE Wallah / Cursa',category:'Technical'},
 {title:'Basic Electronics',issuer:'CircuitBread / Cursa',category:'Technical'},
 {title:'Design Thinking for Beginners',issuer:'Cursa',category:'Other'},
 {title:'Corporate Finance',issuer:'NPTEL',category:'Other'},
 {title:'Solar Panel Installation and Maintenance for Electrician',issuer:'Cursa',category:'Other'}
];
