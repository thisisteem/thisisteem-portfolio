import type { Profile } from "@/content/types";

export const profile: Profile = {
  name: "Chakphet Phachanawan",
  givenName: "Chakphet",
  familyName: "Phachanawan",
  role: "Mobile / Flutter / Frontend Developer",
  pitch:
    "4+ years shipping Flutter apps to App Store and Google Play. Flutter frontend lead on STA Friends.",
  location: "Open to roles in Bangkok or remote",
  email: "chakphet.ph@gmail.com",
  availability: "Available from 1 January 2027",
  releaseLine: "v2027.1 — available from Jan 2027",
  linkedin: {
    href: "https://www.linkedin.com/in/chakphet-phachanawan",
    label: "LinkedIn",
  },
  github: {
    href: "https://github.com/thisisteem",
    label: "GitHub",
  },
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
    { href: "#sta-friends-case-study", label: "View work", kind: "primary" },
    { href: "/cv.pdf", label: "Download CV", kind: "secondary" },
    { href: "/resume", label: "Quick view", kind: "ghost" },
  ],
};
