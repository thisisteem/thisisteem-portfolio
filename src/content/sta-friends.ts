type StaFriendsStepSource = {
  id: string;
  title: string;
  body: string;
  imageIndex: number;
};

export const staFriendsSteps: StaFriendsStepSource[] = [
  {
    id: "rewards",
    title: "Rewards & campaigns",
    body: "Coin rewards and redemption, marketing campaigns, and articles.",
    imageIndex: 0,
  },
  {
    id: "delivery",
    title: "Delivery scheduling + QR",
    body: "Delivery tracking and QR codes. Store promo screens cover booking rubber delivery and delivery status.",
    imageIndex: 1,
  },
  {
    id: "trading",
    title: "Trading & rubber prices",
    body: "Rubber trading platform for Sri Trang Agro-Industry PCL. Store promo screens cover rubber price updates and selling.",
    imageIndex: 2,
  },
  {
    id: "tracking",
    title: "Delivery tracking and QR codes",
    body: "Delivery tracking and QR codes.",
    imageIndex: 3,
  },
];
