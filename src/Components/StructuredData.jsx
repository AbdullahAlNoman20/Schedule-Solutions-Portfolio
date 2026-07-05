import { useEffect } from "react";

const StructuredData = ({ type, data }) => {
  useEffect(() => {
    // Remove existing script if present
    const existingScript = document.querySelector(
      'script[data-schema-type="' + type + '"]'
    );
    if (existingScript) {
      existingScript.remove();
    }

    // Create new script
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-schema-type", type);
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.querySelector(
        'script[data-schema-type="' + type + '"]'
      );
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [type, data]);

  return null;
};

// Schema templates for different pages
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SCHEDULE SOLUTIONS",
  image: "https://schedulesolutionsbpo.com/favicon.png",
  "@id": "https://schedulesolutionsbpo.com/",
  url: "https://schedulesolutionsbpo.com/",
  telephone: "+8801700649963",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Daffodil Smart City, Ashulia",
    addressLocality: "Savar, Dhaka",
    postalCode: "1344",
    addressCountry: "BD",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.8859,
    longitude: 90.2634,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: ["https://www.facebook.com/profile.php?id=61550989898958"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "320",
  },
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Business Process Outsourcing",
  provider: {
    "@type": "Organization",
    name: "SCHEDULE SOLUTIONS",
  },
  areaServed: ["US", "CA", "BD"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "BPO Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MCA Lead Generation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Customer Support",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Telemarketing Services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Virtual Assistance",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing",
        },
      },
    ],
  },
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const articleSchema = (article) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.description,
  image: article.image,
  author: {
    "@type": "Person",
    name: article.author,
  },
  publisher: {
    "@type": "Organization",
    name: "SCHEDULE SOLUTIONS",
    logo: {
      "@type": "ImageObject",
      url: "https://schedulesolutionsbpo.com/favicon.png",
    },
  },
  datePublished: article.date,
  dateModified: article.date,
});

export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export default StructuredData;
