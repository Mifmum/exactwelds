import { siteConfig } from '../config/siteConfig';
import { gallery } from '../content/gallery';

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": siteConfig.company.name,
    "image": `${siteConfig.company.url}${siteConfig.company.ogImage}`,
    "telephone": siteConfig.contact.phoneE164,
    "email": siteConfig.contact.email,
    "url": siteConfig.company.url,
    "areaServed": siteConfig.location.cities.map(entry => {
      const [cityName, stateAbbr] = entry.split(',').map(s => s.trim());
      const stateName =
        stateAbbr === 'MI'
          ? 'Michigan'
          : stateAbbr === 'OH'
            ? 'Ohio'
            : siteConfig.location.state;
      return {
        "@type": "City",
        "name": cityName,
        "containedInPlace": {
          "@type": "State",
          "name": stateName
        }
      };
    }),
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteConfig.location.city,
      "addressRegion": siteConfig.location.stateCode,
      "addressCountry": siteConfig.location.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": siteConfig.location.geo.latitude,
      "longitude": siteConfig.location.geo.longitude
    },
    "priceRange": siteConfig.company.priceRange,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [...siteConfig.contact.openingHours.days],
        "opens": siteConfig.contact.openingHours.opens,
        "closes": siteConfig.contact.openingHours.closes
      }
    ],
    "sameAs": [
      siteConfig.social.facebook
    ]
  };
}

export function generateServicesSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": siteConfig.services.map(service => ({
      "@type": "Service",
      "name": service.title,
      "description": service.description,
      "provider": {
        "@type": "LocalBusiness",
        "name": siteConfig.company.name
      }
    }))
  };
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": siteConfig.owner.fullName,
    "jobTitle": siteConfig.owner.jobTitle,
    "worksFor": {
      "@type": "LocalBusiness",
      "name": siteConfig.company.name
    }
  };
}

export function generateFaqSchema() {
  const allFaqs = siteConfig.faq.groups.flatMap(group => group.items);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateWorkSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": gallery.map((project, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "CreativeWork",
        "name": project.title,
        "description": project.descriptor
      }
    }))
  };
}
