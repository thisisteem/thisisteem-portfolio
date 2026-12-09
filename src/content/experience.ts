import type { Activity, Experience } from "@/content/types";

export const experience: Experience[] = [
  {
    org: "CP Match",
    role: "Mobile Developer (contract)",
    period: "Jan 2026 – Dec 2026",
    summary:
      "Offline-first Flutter POS app (staff + admin), SQL/local storage, receipt printers, and barcode scanners.",
    nda: true,
    job: "mobile-developer",
    status: "running",
  },
  {
    org: "Hugeman Consultant",
    role: "Mobile Developer",
    period: "Sep 2022 – Jan 2026",
    summary:
      "LightRemit, STA Friends, STA Back office, and Skyller Platforms. On STA Friends: joined at login, built most of the app, then Flutter frontend lead — sprint planning, code review, mentoring juniors, and automated CI/CD.",
    nda: false,
    job: "mobile-developer",
    status: "passed",
  },
  {
    org: "Freelance",
    role: "Mobile and frontend developer",
    summary:
      "VM KKU, team project: pets, vaccines, vet appointments, and real-time vet chat. Published the app to the App Store and Google Play.",
    nda: false,
    job: "mobile-frontend",
    status: "passed",
  },
  {
    org: "AI9",
    role: "Intern, fullstack",
    summary:
      "TASANA, team internship: web app for creating and editing timed video subtitles.",
    nda: false,
    job: "fullstack-intern",
    status: "passed",
  },
  {
    org: "University projects",
    role: "Design and development",
    summary:
      "Team of 1–2. Virtual Run KKU, Bioquest, Smart Farm, OKR System, and Dalyble.",
    nda: false,
    job: "design-dev",
    status: "passed",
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
