export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": "https://loisbanksbeauty.com/#store",
    name: "LoisBanks Beauty",
    url: "https://loisbanksbeauty.com",
    logo: "https://res.cloudinary.com/datpkisht/image/upload/v1788105362/aduppkeags21kxmmmsbr.svg",
    image: "https://res.cloudinary.com/datpkisht/image/upload/v1787147828/i1avstooywwwrsd0l99t.jpg",
    description:
      "Premium human hair wigs, beauty essentials and athleisure from LoisBanks Beauty in Lekki, Lagos, with worldwide delivery.",
    telephone: "+2348105001284",
    email: "lbanksluxuryhairs@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1st Floor, Jubilee Mall, Admiralty Way, Lekki Phase 1",
      addressLocality: "Lekki",
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
    areaServed: ["Nigeria", "United States", "United Kingdom", "Canada", "United Arab Emirates", "South Africa", "Ghana", "Australia"].map(
      (name) => ({ "@type": "Country", name }),
    ),
    sameAs: ["https://www.instagram.com/loisbanks_hair"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}