import { siteConfig } from '../config/siteConfig';

export const NAP = {
  name: siteConfig.company.name,
  phone: siteConfig.contact.phone,
  phoneE164: siteConfig.contact.phoneE164,
  email: siteConfig.contact.email,
  serviceArea: siteConfig.location.primaryRegion,
  cities: siteConfig.location.cities,
  hours: siteConfig.contact.hours,
  bbbAccreditedSince: siteConfig.credentials.bbbAccreditedSince,
  social: { facebook: siteConfig.social.facebook },
};
