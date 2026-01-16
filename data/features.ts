// Features data
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "🚚",
    title: "Free Shipping",
    description: "On orders over $100",
  },
  {
    icon: "🔄",
    title: "Easy Returns",
    description: "30 day return policy",
  },
  {
    icon: "🔒",
    title: "Secure Payment",
    description: "100% secure checkout",
  },
  {
    icon: "💬",
    title: "24/7 Support",
    description: "Dedicated support team",
  },
];

export default features;