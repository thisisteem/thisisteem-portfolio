import type { Profile } from "@/content/types";

export const profile: Profile = {
  name: "Chakphet Phachanawan",
  role: "Mobile / Flutter / Frontend Developer",
  pitch: "Flutter and frontend developer. Available from 1 January 2027.",
  email: "chakphet.ph@gmail.com",
  availability: "Available from 1 January 2027",
  releaseLine: "v2027.1 — available from Jan 2027",
  photo: {
    src: "/profile-800.webp",
    alt: "Portrait of Chakphet Phachanawan",
    width: 800,
    height: 800,
  },
  cv: {
    href: "/cv.pdf",
    label: "Download CV",
  },
  ctas: [
    { href: "#projects", label: "View work" },
    { href: "/cv.pdf", label: "Download CV" },
    { href: "#experience", label: "Quick view" },
  ],
};
