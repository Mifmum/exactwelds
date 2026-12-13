import {
  TRADE_PRESETS,
  type SiteConfig,
  type TradePresetKey,
  type ServiceItem,
  type CoreServiceSummary,
  type FaqItem,
  type FaqGroup,
  type SelectOption,
} from './presets/tradePresets';

export type {
  SiteConfig,
  TradePresetKey,
  ServiceItem,
  CoreServiceSummary,
  FaqItem,
  FaqGroup,
  SelectOption,
};
export { TRADE_PRESETS };

/**
 * 1. Choose which trade preset to activate:
 *    'exactWelds' | 'mobileMechanic' | 'treeService' | 'concreteFencing' | 'landscaping' | 'handymanRemodel'
 */
export const ACTIVE_PRESET: TradePresetKey = 'exactWelds';

/**
 * 2. Optional quick overrides for spinning up a prospect demo in seconds.
 *    Uncomment and edit any field below — leave undefined to use the active preset's defaults.
 */
export interface BusinessOverrides {
  name?: string;
  ownerName?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  email?: string;
  primaryRegion?: string;
  cities?: string[];
}

export const BUSINESS_OVERRIDES: BusinessOverrides = {
  // name: 'Summit Tree Care',
  // ownerName: 'Jake Dawson',
  // phoneDisplay: '419-555-0199',
  // phoneHref: '+14195550199',
  // email: 'jake@summittreecare.com',
  // primaryRegion: 'Toledo and Northwest Ohio',
  // cities: ['Toledo', 'Perrysburg', 'Maumee', 'Sylvania'],
};

function splitTwoWordName(full: string): { first: string; rest: string } {
  const parts = full.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { first: parts[0] ?? '', rest: '' };
  }
  return { first: parts[0], rest: parts.slice(1).join(' ') };
}

export function buildSiteConfig(
  presetKey: TradePresetKey,
  business: BusinessOverrides = {},
): SiteConfig {
  const base = TRADE_PRESETS[presetKey];

  const companyNameSplit = business.name ? splitTwoWordName(business.name) : null;
  const ownerNameSplit = business.ownerName ? splitTwoWordName(business.ownerName) : null;
  const normalizedPhoneE164 = business.phoneHref
    ? business.phoneHref.replace(/^tel:/i, '')
    : undefined;

  return {
    ...base,
    company: {
      ...base.company,
      ...(business.name && companyNameSplit
        ? {
            name: business.name,
            nameFirst: companyNameSplit.first,
            nameAccent: companyNameSplit.rest || base.company.nameAccent,
          }
        : {}),
    },
    owner: {
      ...base.owner,
      ...(business.ownerName && ownerNameSplit
        ? {
            fullName: business.ownerName,
            firstName: ownerNameSplit.first,
          }
        : {}),
    },
    contact: {
      ...base.contact,
      ...(business.phoneDisplay ? { phone: business.phoneDisplay } : {}),
      ...(normalizedPhoneE164 ? { phoneE164: normalizedPhoneE164 } : {}),
      ...(business.email ? { email: business.email } : {}),
    },
    location: {
      ...base.location,
      ...(business.primaryRegion
        ? {
            primaryRegion: business.primaryRegion,
            shortRegion: business.primaryRegion,
          }
        : {}),
      ...(business.cities && business.cities.length > 0
        ? {
            cities: business.cities,
            city: business.cities[0],
          }
        : {}),
    },
    quoteForm: {
      ...base.quoteForm,
      ...(business.name ? { emailSubjectPrefix: `${business.name} Quote Request` } : {}),
    },
  };
}

export const siteConfig: SiteConfig = buildSiteConfig(ACTIVE_PRESET, BUSINESS_OVERRIDES);
