import type { Metadata } from "next";
import FAQ from "@/app/components/faq";

export const metadata: Metadata = {
  title: "Contact Our Wig Store in Lekki, Lagos",
  description:
    "Contact LoisBanks Beauty or visit us at Jubilee Mall, Lekki Phase 1, Lagos, for human hair wigs, orders and delivery questions.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <FAQ />
    </>
  );
}