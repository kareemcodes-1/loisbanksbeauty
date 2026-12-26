import type { Metadata } from "next";
import Testimonials from "@/app/components/testimonials";

export const metadata: Metadata = {
  title: {
    default: "Buy Human Hair Wigs in Lagos, Nigeria",
    template: "%s | LoisBanks Beauty",
  },
  description:
    "Shop premium human hair wigs from LoisBanks Beauty. Order online with worldwide delivery or visit our store in Lekki, Lagos.",
};

export default function ShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <Testimonials />
    </>
  );
}