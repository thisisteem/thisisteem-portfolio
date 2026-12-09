type StaFriendsStepSource = {
  id: string;
  title: string;
  body: string;
  imageIndex: number;
  showStoreLinks: boolean;
};

export const staFriendsSteps: StaFriendsStepSource[] = [
  {
    id: "farmers",
    title: "For rubber farmers",
    body: "STA Friends is a smart rubber trading mobile app for Sri Trang Agro-Industry PCL. It puts prices, selling, and farm services in one place for rubber farmers.",
    imageIndex: 0,
    showStoreLinks: false,
  },
  {
    id: "joined",
    title: "From the first feature",
    body: "Joined at the first feature (login) and built most of the app.",
    imageIndex: 1,
    showStoreLinks: false,
  },
  {
    id: "features",
    title: "Core features",
    body: "Rubber trading, delivery tracking with QR codes, coin rewards, OTP and social login, biometric and PIN security, real-time chat, push notifications, Google Maps polygons, and weather forecasts.",
    imageIndex: 2,
    showStoreLinks: false,
  },
  {
    id: "lead",
    title: "Flutter frontend lead",
    body: "Became Flutter frontend lead: sprint planning, code review, and mentoring juniors.",
    imageIndex: 3,
    showStoreLinks: false,
  },
  {
    id: "outcome",
    title: "100K+ downloads on Google Play",
    body: "Public outcome: 100K+ downloads on Google Play.",
    imageIndex: 4,
    showStoreLinks: true,
  },
];
