import type { Activity, Experience } from "@/content/types";

export const experience: Experience[] = [
  {
    org: "CP Match",
    role: "Mobile Developer (contract)",
    period: "Jan 2026 – Dec 2026",
    summary:
      "Offline-first Flutter POS app (staff + admin), SQL/local storage, receipt printers, and barcode scanners.",
    nda: true,
  },
  {
    org: "Hugeman Consultant",
    role: "Mobile Developer",
    period: "",
    summary:
      "LightRemit, STA Friends, STA Back office, and Skyller Platforms. On STA Friends: frontend technical lead and primary point of contact; code reviews; mentoring; sprint planning; automated CI/CD.",
    nda: false,
  },
  {
    org: "Freelance",
    role: "Mobile and frontend developer",
    period: "",
    summary:
      "VM KKU, team project: managing pets, tracking vaccines, booking vet appointments, and real-time vet chat.",
    nda: false,
  },
  {
    org: "AI9",
    role: "Intern, fullstack",
    period: "",
    summary:
      "TASANA, team internship: web app for creating and editing timed video subtitles.",
    nda: false,
  },
  {
    org: "University projects",
    role: "Design and development",
    period: "",
    summary:
      "Team of 1–2. Virtual Run KKU, Bioquest, Smart Farm, OKR System, and Dalyble.",
    nda: false,
  },
];

export const activities: Activity[] = [
  {
    title: "LINE Developers University Workshop 2022",
    items: [
      "Learn how to build LINE Chatbot using Dialogflow.",
      "Build LIFF app without caching.",
    ],
  },
  {
    title: "KBTG Roadshow 2020",
    items: ["Attend seminar."],
  },
  {
    title: "Growth Hacking & UX/UI Design Workshop",
    items: ["Learn how to design UX/UI of website and mobile platform."],
  },
  {
    title: "Test Development and Test-Driven Development (TDD)",
    items: ["Learn how to test applications fast & effectively."],
  },
  {
    title: "Teacher Assistant",
    items: ["Assist teacher in Fundamental Computer Programming course."],
  },
];
