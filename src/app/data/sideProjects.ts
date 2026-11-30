import type { L } from "../../i18n/config";

export type SideProject = {
  id: string;
  img: string;
  title: L;
  description: L;
  tech: string[];
  link: string;
};

const same = (s: string): L => ({ en: s, th: s });

export const sideProjects: SideProject[] = [
  {
    id: "saboard",
    img: "/assets/saboard.png",
    title: {
      en: "Student affairs FAQ web application",
      th: "เว็บแอปพลิเคชันสนับสนุนงานกิจการนักศึกษาสำหรับตอบคำถามที่พบบ่อย",
    },
    description: {
      en: "My final-year university project: a content management system where staff add, edit and delete questions, news, categories and users.",
      th: "โปรเจกต์จบปี 4 เป็นเว็บแอปพลิเคชันที่ใช้ระบบจัดการคอนเทนต์ (Content Management System) คือ เพิ่ม ลบ แก้ไข คำถาม ข่าวสาร หมวดหมู่ ผู้ใช้ เป็นต้น",
    },
    tech: ["Laravel", "Tailwind", "MySQL"],
    link: "https://saboard.chesster.net/",
  },
  {
    id: "finhome",
    img: "/assets/finhome.png",
    title: same("Finhome"),
    description: {
      en: "A real estate CMS website built with two other freelancers. I built the frontend in React and Tailwind CSS.",
      th: "เป็นเว็บไซต์ CMS ที่ทำกับฟรีแลนซ์อีกสองคน โดยผมทำ Frontend ด้วย ReactJS และ TailwindCSS",
    },
    tech: ["ReactJS", "Tailwind"],
    link: "https://finhome.co.th/",
  },
  {
    id: "itfeature",
    img: "/assets/itfeature.png",
    title: same("ITFeature"),
    description: {
      en: "A website for offering freelance services, built with Next.js and Tailwind CSS.",
      th: "เป็นเว็บไซต์รับงานฟรีแลนซ์ โดยพัฒนาด้วย Nextjs และ TailwindCSS",
    },
    tech: ["Nextjs", "TailwindCSS"],
    link: "https://itfeature.vercel.app/",
  },
  {
    id: "movie-search",
    img: "/assets/MovieSearch.png",
    title: same("MovieSearch"),
    description: {
      en: "A practice project for fetching data from an API, using the free OMDb API. Built with Vue and Tailwind CSS.",
      th: "เป็นเว็บไซต์ที่ผมได้ฝึกการ Fetch API โดยใช้ API ฟรีของ OMDb API โดยพัฒนาด้วย VueJS และ TailwindCSS",
    },
    tech: ["VueJS", "TailwindCSS"],
    link: "https://smovies-search.netlify.app/",
  },
  {
    id: "hbdtemplate",
    img: "/assets/hbdtemplate.png",
    title: same("Happy Birthday Template"),
    description: {
      en: "A birthday card template site built with React and Tailwind CSS.",
      th: "เป็นเว็บไซต์ที่ผมได้ทำการจัดทำ Template สำหรับการ์ดวันเกิด โดยพัฒนาด้วย ReactJS และ TailwindCSS",
    },
    tech: ["ReactJS", "TailwindCSS"],
    link: "https://hbd-namwan.netlify.app/",
  },
  {
    id: "ramdomtamsang",
    img: "/assets/randomtamsang.png",
    title: same("RandomTamsang"),
    description: {
      en: "I never knew what to order at made-to-order food stalls, so I built a site that picks a dish for me.",
      th: "เป็นเว็บไซต์ที่ผมได้จัดทำเนื่องจากผมเกิดปัญหาไปร้านอาหารตามสั่งแล้วไม่รู้จะสั่งอะไร เลยพัฒนาเว็บไซต์นี้ขึ้นมา",
    },
    tech: ["ReactJS", "TailwindCSS"],
    link: "https://random-tamsang.netlify.app/",
  },
  {
    id: "nextjsfetchapi",
    img: "/assets/nextjsfetchapi.png",
    title: same("Nextjs Fetch API"),
    description: {
      en: "A practice project fetching data from the DummyJSON API with Next.js and Tailwind CSS.",
      th: "เป็นเว็บไซต์ที่ผมได้ทำการลองฝึก Fetch API ของ DummyJson โดยใช้ Nextjs และ TailwindCSS",
    },
    tech: ["Nextjs", "TailwindCSS"],
    link: "https://nextjs-dummyjson.netlify.app/",
  },
];
