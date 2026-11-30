import type { Locale } from "./config";

const en = {
  meta: {
    title: "Sirawit Makdee · Web developer (PHP, Laravel)",
    description:
      "Web developer in Bangkok building business systems in Laravel and MySQL: online stores connected to ERP, accounting and purchasing modules, traceability, and PHP upgrades.",
    ogDescription:
      "Online stores connected to ERP, accounting and purchasing modules, rubber latex traceability, and a PHP 5.6 to 8.5 upgrade.",
  },
  common: {
    skip: "Skip to content",
    resume: "Résumé",
    resumePdf: "Résumé (PDF)",
    github: "GitHub profile",
    linkedin: "LinkedIn profile",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    langLabel: "Language",
    location: "Bangkok, Thailand",
  },
  nav: { work: "Work", experience: "Experience", contact: "Contact" },
  footer: { side: "Side projects", uses: "Uses", stack: "Tech stack" },
  video: {
    label:
      "30-second intro: Sirawit Makdee, full-stack web developer, with walkthroughs of the e-commerce, EUDR traceability and accounting projects",
    play: "Play intro",
    pause: "Pause",
    playLabel: "Play intro video",
    pauseLabel: "Pause intro video",
  },
  hero: {
    tagline: "Web developer (PHP, Laravel) in Bangkok",
    titleBefore: "I build the systems Thai businesses ",
    titleHighlight: "sell, buy and account",
    titleAfter: " with.",
    intro:
      "I'm Sirawit, a web developer at Orange Technology Solution. Most of my work is in Laravel and MySQL: online stores connected to ERP, accounting and purchasing modules, a rubber latex traceability system, and an upgrade from PHP 5.6 to 8.5.",
    cta: "See selected work",
    facts: [
      { k: "Now", v: "Web Developer, Orange Technology Solution" },
      { k: "Team", v: "2 to 3 people, client meeting to deployment" },
      { k: "Degree", v: "B.S. Computer Science, RMUTP" },
    ],
  },
  work: {
    title: "Selected work",
    note: "Client systems are private, so every screen here is a mockup with sample data. The descriptions are what I actually built.",
    more: "More systems I've worked on",
    readMore: "read more",
    archiveBefore: "Earlier React, Vue and Next.js side projects are in the ",
    archiveLink: "side project archive",
    archiveAfter: ".",
  },
  experience: {
    title: "Experience",
    intro:
      "Intern at Orange Technology Solution in 2024, back full-time in 2025, now main developer on client projects.",
    jobs: [
      {
        role: "Web Developer",
        company: "Orange Technology Solution",
        period: "Jun 2025 – Present",
        points: [
          "Meet clients to collect requirements, then build, test and deploy the system.",
          "Main developer on the e-commerce and EUDR traceability projects.",
        ],
      },
      {
        role: "Web Programmer Intern",
        company: "Orange Technology Solution",
        period: "Jun 2024 – Oct 2024",
        points: [
          "Fixed bugs and added features on Laravel and MySQL back-office sites, and checked site files for malware.",
        ],
      },
      {
        role: "Freelance Frontend Developer",
        company: "With two friends",
        period: "Jun 2024 – Sep 2024",
        points: ["Built responsive websites with React and Tailwind CSS."],
      },
    ],
    education: {
      period: "2021 – 2024",
      degree: "B.S. Computer Science",
      school: "Rajamangala University of Technology Phra Nakhon · GPAX 3.61",
    },
    skillsTitle: "Skills",
    skillGroups: ["Backend", "Frontend", "Database and tools"],
  },
  contact: {
    title: "Need a system built, connected to your ERP, or upgraded?",
    body: "Send me what you have now and what you need it to do. I usually reply within a working day.",
  },
  detail: {
    back: "All work",
    type: "Type",
    role: "My role",
    stack: "Stack",
    caption: "Mockup with sample data. The client's system is private.",
    does: "What it does",
    built: "What I built",
    more: "More work",
    prev: "Previous",
    next: "Next",
  },
  side: {
    title: "Side projects",
    description: "Earlier React, Vue, Next.js and Laravel side projects.",
    intro: "Things I built while learning React, Vue and Next.js, plus my final-year university project.",
    back: "Selected work",
    open: "Open live site",
    screenshot: "Screenshot of",
  },
  uses: {
    title: "Uses",
    intro: "The hardware and software I use every day.",
    categories: [
      {
        title: "Hardware",
        items: [
          { label: "Laptop", name: "MacBook Air" },
          { label: "PC", name: "Windows PC Setup" },
        ],
      },
      {
        title: "Dev tools",
        items: [
          { label: "IDE", name: "Antigravity IDE" },
          { label: "Terminal", name: "iTerm2" },
          { label: "Browser", name: "Google Chrome" },
          { label: "Design", name: "Figma" },
        ],
      },
      {
        title: "Productivity",
        items: [
          { label: "AI tools", name: "Antigravity CLI, Gemini CLI" },
          { label: "Notes", name: "Apple Notes" },
          { label: "Tasks", name: "Apple Notes" },
        ],
      },
    ],
  },
  stack: {
    title: "Tech stack",
    intro: "Languages, frameworks and tools I use to build web applications.",
    groups: ["Backend", "Frontend", "Data and infrastructure"],
  },
  notFound: {
    title: "Page not found",
    body: "The page you were looking for doesn't exist or has moved.",
    home: "Back to the home page",
  },
};

export type Dictionary = typeof en;

const th: Dictionary = {
  meta: {
    title: "Sirawit Makdee · นักพัฒนาเว็บ (PHP, Laravel)",
    description:
      "นักพัฒนาเว็บในกรุงเทพฯ สร้างระบบธุรกิจด้วย Laravel และ MySQL ทั้งร้านค้าออนไลน์ที่เชื่อมกับ ERP โมดูลบัญชีและจัดซื้อ ระบบตรวจสอบย้อนกลับ และการอัปเกรด PHP",
    ogDescription:
      "ร้านค้าออนไลน์ที่เชื่อมกับ ERP โมดูลบัญชีและจัดซื้อ ระบบตรวจสอบย้อนกลับน้ำยาง และการอัปเกรด PHP 5.6 เป็น 8.5",
  },
  common: {
    skip: "ข้ามไปยังเนื้อหา",
    resume: "เรซูเม่",
    resumePdf: "เรซูเม่ (PDF)",
    github: "โปรไฟล์ GitHub",
    linkedin: "โปรไฟล์ LinkedIn",
    toLight: "เปลี่ยนเป็นธีมสว่าง",
    toDark: "เปลี่ยนเป็นธีมมืด",
    langLabel: "ภาษา",
    location: "กรุงเทพฯ",
  },
  nav: { work: "ผลงาน", experience: "ประสบการณ์", contact: "ติดต่อ" },
  footer: { side: "โปรเจกต์ส่วนตัว", uses: "เครื่องมือที่ใช้", stack: "เทคโนโลยีที่ใช้" },
  video: {
    label:
      "วิดีโอแนะนำตัว 30 วินาที: Sirawit Makdee นักพัฒนาเว็บแบบ Full-Stack พร้อมตัวอย่างระบบอีคอมเมิร์ซ ระบบตรวจสอบย้อนกลับ EUDR และโมดูลบัญชี",
    play: "เล่นวิดีโอ",
    pause: "หยุด",
    playLabel: "เล่นวิดีโอแนะนำตัว",
    pauseLabel: "หยุดวิดีโอแนะนำตัว",
  },
  hero: {
    tagline: "นักพัฒนาเว็บ (PHP, Laravel) ในกรุงเทพฯ",
    titleBefore: "ผมสร้างระบบที่ธุรกิจไทยใช้",
    titleHighlight: "ขายของ จัด\u2060ซื้อ และทำบัญชี",
    titleAfter: "",
    intro:
      "ผมเป็นนักพัฒนาเว็บที่ Orange Technology Solution งานส่วนใหญ่ใช้ Laravel และ MySQL ทั้งร้านค้าออนไลน์ที่เชื่อมกับ ERP โมดูลบัญชีและจัดซื้อ ระบบตรวจสอบย้อนกลับน้ำยาง และการอัป\u2060เกรดระบบจาก PHP 5.6 เป็น 8.5",
    cta: "ดูผลงาน",
    facts: [
      { k: "ปัจจุบัน", v: "Web Developer ที่ Orange Technology Solution" },
      { k: "ทีม", v: "2–3 คน ตั้งแต่คุยกับลูกค้าจนถึง deploy" },
      { k: "การศึกษา", v: "วท.บ. วิทยาการคอมพิวเตอร์ มทร.พระนคร" },
    ],
  },
  work: {
    title: "ผลงานที่คัดมา",
    note: "ระบบของลูกค้าเป็นข้อมูลภายใน หน้าจอทั้งหมดจึงเป็นภาพจำลองที่ใช้ข้อมูลตัวอย่าง ส่วนคำอธิบายคือสิ่งที่ผมทำจริง",
    more: "ระบบอื่นที่ผมเคยทำ",
    readMore: "อ่านเพิ่มเติม",
    archiveBefore: "โปรเจกต์ส่วนตัวก่อนหน้านี้ที่ทำด้วย React, Vue และ Next.js ดูได้ที่",
    archiveLink: "รวมโปรเจกต์ส่วนตัว",
    archiveAfter: "",
  },
  experience: {
    title: "ประสบการณ์",
    intro:
      "ฝึกงานที่ Orange Technology Solution ในปี 2024 กลับมาทำงานประจำในปี 2025 และตอนนี้เป็นนักพัฒนาหลักในโปรเจกต์ของลูกค้า",
    jobs: [
      {
        role: "Web Developer",
        company: "Orange Technology Solution",
        period: "มิ.ย. 2025 – ปัจจุบัน",
        points: [
          "พบลูกค้าเพื่อเก็บความต้องการ แล้วพัฒนา ทดสอบ และ deploy ระบบ",
          "นักพัฒนาหลักในโปรเจกต์อีคอมเมิร์ซและระบบตรวจสอบย้อนกลับ EUDR",
        ],
      },
      {
        role: "นักศึกษาฝึกงาน Web Programmer",
        company: "Orange Technology Solution",
        period: "มิ.ย. 2024 – ต.ค. 2024",
        points: [
          "แก้บั๊กและเพิ่มฟีเจอร์ให้เว็บหลังบ้านที่ใช้ Laravel และ MySQL รวมถึงตรวจหามัลแวร์ในไฟล์ของเว็บไซต์",
        ],
      },
      {
        role: "ฟรีแลนซ์ Frontend Developer",
        company: "ร่วมกับเพื่อนอีกสองคน",
        period: "มิ.ย. 2024 – ก.ย. 2024",
        points: ["สร้างเว็บไซต์แบบ responsive ด้วย React และ Tailwind CSS"],
      },
    ],
    education: {
      period: "2021 – 2024",
      degree: "วท.บ. วิทยาการคอมพิวเตอร์",
      school: "มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร · GPAX 3.61",
    },
    skillsTitle: "ทักษะ",
    skillGroups: ["Backend", "Frontend", "ฐานข้อมูลและเครื่องมือ"],
  },
  contact: {
    title: "อยากได้ระบบใหม่ เชื่อมกับ ERP หรืออัปเกรดระบบเดิม?",
    body: "ส่งรายละเอียดระบบที่มีอยู่ตอนนี้และสิ่งที่อยากให้ทำได้มาได้เลย ปกติผมตอบกลับภายในหนึ่งวันทำการ",
  },
  detail: {
    back: "ผลงานทั้งหมด",
    type: "ประเภท",
    role: "บทบาท",
    stack: "เทคโนโลยี",
    caption: "ภาพจำลองที่ใช้ข้อมูลตัวอย่าง ระบบจริงของลูกค้าเป็นข้อมูลภายใน",
    does: "ระบบนี้ทำอะไร",
    built: "สิ่งที่ผมทำ",
    more: "ผลงานอื่น",
    prev: "ก่อนหน้า",
    next: "ถัดไป",
  },
  side: {
    title: "โปรเจกต์ส่วนตัว",
    description: "โปรเจกต์ส่วนตัวที่ทำด้วย React, Vue, Next.js และ Laravel",
    intro: "งานที่ทำระหว่างฝึก React, Vue และ Next.js รวมถึงโปรเจกต์จบของมหาวิทยาลัย",
    back: "ผลงานที่คัดมา",
    open: "เปิดเว็บไซต์จริง",
    screenshot: "ภาพหน้าจอ",
  },
  uses: {
    title: "เครื่องมือที่ใช้",
    intro: "ฮาร์ดแวร์และซอฟต์แวร์ที่ผมใช้ทุกวัน",
    categories: [
      {
        title: "ฮาร์ดแวร์",
        items: [
          { label: "แล็ปท็อป", name: "MacBook Air" },
          { label: "PC", name: "คอมพิวเตอร์ Windows" },
        ],
      },
      {
        title: "เครื่องมือพัฒนา",
        items: [
          { label: "IDE", name: "Antigravity IDE" },
          { label: "เทอร์มินัล", name: "iTerm2" },
          { label: "เบราว์เซอร์", name: "Google Chrome" },
          { label: "ออกแบบ", name: "Figma" },
        ],
      },
      {
        title: "การทำงาน",
        items: [
          { label: "เครื่องมือ AI", name: "Antigravity CLI, Gemini CLI" },
          { label: "โน้ต", name: "Apple Notes" },
          { label: "งานที่ต้องทำ", name: "Apple Notes" },
        ],
      },
    ],
  },
  stack: {
    title: "เทคโนโลยีที่ใช้",
    intro: "ภาษา เฟรมเวิร์ก และเครื่องมือที่ผมใช้สร้างเว็บแอปพลิเคชัน",
    groups: ["Backend", "Frontend", "ข้อมูลและโครงสร้างพื้นฐาน"],
  },
  notFound: {
    title: "ไม่พบหน้านี้",
    body: "หน้าที่คุณหาไม่มีอยู่หรือถูกย้ายไปแล้ว",
    home: "กลับไปหน้าแรก",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, th };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
