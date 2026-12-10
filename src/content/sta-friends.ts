type StaFriendsStepSource = {
  id: string;
  title: string;
  body: string;
  imageIndex: number;
  showStoreLinks: boolean;
};

export const staFriendsSteps: StaFriendsStepSource[] = [
  {
    id: "trading",
    title: "Trading & realtime prices",
    body: "Rubber trading platform for Sri Trang Agro-Industry PCL. Store promo screens cover rubber price updates and selling.",
    imageIndex: 3,
    showStoreLinks: false,
  },
  {
    id: "delivery",
    title: "Delivery scheduling + QR",
    body: "Delivery tracking and QR codes. Store promo screens cover booking rubber delivery and delivery status.",
    imageIndex: 2,
    showStoreLinks: false,
  },
  {
    id: "rewards",
    title: "Rewards & campaigns",
    body: "Coin rewards and redemption, marketing campaigns, and articles.",
    imageIndex: 1,
    showStoreLinks: false,
  },
  {
    id: "role",
    title: "Role: from first feature to frontend lead",
    body: "Joined at the first feature (login), built most of the app, then became Flutter frontend lead: sprint planning, code review, and mentoring juniors.",
    imageIndex: 0,
    showStoreLinks: true,
  },
];
