import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-surface-container-low pt-20 pb-12 lg:pb-8">
      <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <span className="font-display font-black text-2xl tracking-wider uppercase text-on-background">
              {siteConfig.company.nameFirst} <span className="text-primary">{siteConfig.company.nameAccent}</span>
            </span>
            <p className="body-sm text-on-surface-variant">
              {siteConfig.company.tagline}
            </p>
            <div className="mt-2 flex items-center gap-2 text-on-background">
              <ShieldCheck size={20} className="text-primary" />
              <span className="text-label">{siteConfig.credentials.bbbLabel}</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h3 className="text-label text-on-background">Navigation</h3>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {['Home', 'Services', 'Work', 'About', 'Reviews', 'FAQ'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="body-sm text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm w-fit"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h3 className="text-label text-on-background">Contact</h3>
            <div className="flex flex-col gap-3">
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="mono-md text-on-background hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm w-fit">
                {siteConfig.contact.phone}
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="body-sm text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm w-fit">
                {siteConfig.contact.email}
              </a>
              <p className="body-sm text-on-surface-variant">
                {siteConfig.location.primaryRegion}
              </p>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-4">
            <h3 className="text-label text-on-background">Service Area & Hours</h3>
            <div className="flex flex-col gap-2">
              <p className="body-sm text-on-surface-variant">
                {siteConfig.location.cities.slice(0, 6).join(', ')} &amp; surrounding {siteConfig.location.regionShortName} communities.
              </p>
              <p className="body-sm text-on-surface-variant">
                {siteConfig.contact.hours}
              </p>
              <Link
                to="/quote"
                className="body-sm font-semibold text-primary hover:text-primary-pressed transition-colors mt-1 w-fit"
              >
                Request a Free Quote &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="body-sm text-on-surface-muted text-center md:text-left">
            &copy; {new Date().getFullYear()} {siteConfig.company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-label text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-primary mr-2" />
              {siteConfig.company.licensedBadge}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
