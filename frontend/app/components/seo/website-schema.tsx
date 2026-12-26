const siteUrl = "https://loisbanksbeauty.com";

const navigation = [
  { name: "Home", path: "" },
  { name: "Shop", path: "/shop" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoisBanks Beauty",
    alternateName: "LoisBanks",
    url: siteUrl,
    hasPart: navigation.map(({ name, path }) => ({
      "@type": "SiteNavigationElement",
      name,
      url: `${siteUrl}${path}`,
    })),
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