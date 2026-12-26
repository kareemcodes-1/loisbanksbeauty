import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our Hair Store in Lekki, Lagos",
  description:
    "Discover the story behind LoisBanks Beauty, a human hair wig vendor in Lekki, Lagos, focused on quality and elegance, with worldwide delivery.",
  alternates: { canonical: "/about" },
};

const AboutLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default AboutLayout;