type StaFriendsStepSource = {
  id: string;
  title: string;
  body: string;
  imageIndex: number;
};

export const staFriendsSteps: StaFriendsStepSource[] = [
  {
    id: "services",
    title: "Prices, selling, and articles",
    body: "Store promo highlights rubber prices, selling, and news and articles in one view.",
    imageIndex: 0,
  },
  {
    id: "price-chart",
    title: "Rubber price chart",
    body: "Store promo shows opening rubber prices and a line chart in the app.",
    imageIndex: 1,
  },
  {
    id: "sell-flow",
    title: "Rubber sell flow",
    body: "Store promo walks through offer for sale, schedule delivery, and receive payment.",
    imageIndex: 2,
  },
  {
    id: "delivery-appointment",
    title: "Delivery appointment and status",
    body: "Store promo covers booking a rubber delivery date and checking delivery status.",
    imageIndex: 3,
  },
];