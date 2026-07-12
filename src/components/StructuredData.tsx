const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "ZenTen Vending",
  url: "https://www.zentenvending.com",
  telephone: "+1-214-494-9985",
  email: "Admin@ZenTenVending.com",
  areaServed: "North Dallas and North DFW, Texas",
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
