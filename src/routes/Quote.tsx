import React from 'react';
import { Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { QuoteForm } from '../components/forms/QuoteForm';
import { Card } from '../components/ui/Card';
import { siteConfig } from '../config/siteConfig';
import quoteFeatureImg from '../assets/gallery/img-damaged-bumper.jpg';

export function Quote() {
  return (
    <>
      <SeoHead
        title={siteConfig.seo.pages.quote.title}
        description={siteConfig.seo.pages.quote.description}
      />

      <main className="pb-24 lg:pb-0 pt-[72px] bg-surface-container-low min-h-screen">
        <section className="py-16 lg:py-24 max-w-[1280px] mx-auto px-6 lg:px-12">
          <h1 className="display-xl uppercase mb-12">
            <span className="text-on-background block">PRECISION</span>
            <span className="text-primary block">QUOTING.</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Form Column */}
            <div className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1">
              <QuoteForm />
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2 flex flex-col gap-6">
              <Card className="border-none shadow-none bg-surface-container-lowest">
                <h2 className="display-sm uppercase mb-2">GET A FREE WELDING QUOTE</h2>
                <p className="body-base text-on-surface-variant">
                  Most quotes come back within {siteConfig.quoteForm.responseTimeText}.
                </p>
              </Card>

              <Card className="border-l-4 border-l-primary border-t-0 border-r-0 border-b-0 rounded-l-none bg-surface-container-lowest flex items-center gap-6">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center shrink-0">
                  <Phone size={24} className="text-primary" />
                </div>
                <div>
                  <div className="text-label text-on-background mb-1">EMERGENCY OR QUESTIONS?</div>
                  <a href={`tel:${siteConfig.contact.phoneE164}`} className="display-sm text-on-background hover:text-primary transition-colors">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-surface-container-lowest p-6 flex flex-col items-center text-center">
                  <MapPin size={24} className="text-primary mb-4" />
                  <div className="text-label text-on-background mb-1">SERVICE AREA</div>
                  <div className="body-sm text-on-surface-variant">{siteConfig.location.shortRegion}</div>
                </Card>
                <Card className="bg-surface-container-lowest p-6 flex flex-col items-center text-center">
                  <Clock size={24} className="text-primary mb-4" />
                  <div className="text-label text-on-background mb-1">SHOP HOURS</div>
                  <div className="body-sm text-on-surface-variant">{siteConfig.contact.shortHours}</div>
                </Card>
              </div>

              <Card className="bg-surface-container-lowest flex items-center gap-6">
                <div className="w-12 h-12 bg-surface-container-high rounded-sm flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} className="text-on-surface-variant" />
                </div>
                <div>
                  <div className="text-label text-on-background mb-1">CERTIFIED AUTHORITY</div>
                  <div className="body-sm text-on-surface-variant">{siteConfig.credentials.awsRoleBadge}</div>
                </div>
              </Card>

              <div className="bg-surface-container-lowest p-6 rounded-sm shadow-card relative">
                <div className="absolute top-0 left-0 w-[4px] h-full bg-primary" />
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-primary" />
                  <h3 className="text-label text-on-background">PRECISION CAPABILITIES</h3>
                </div>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  {siteConfig.capabilities.map((cap) => (
                    <div key={cap.label}>
                      <div className="text-label text-on-surface-variant mb-1">{cap.label}</div>
                      <div className="mono-sm text-on-background">{cap.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative rounded-sm overflow-hidden shadow-card h-64">
                <img
                  src={quoteFeatureImg}
                  alt={`Structural steel weld repair by ${siteConfig.company.name}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-panel/90 via-dark-panel/40 to-transparent flex flex-col justify-end p-6">
                  <h3 className="display-sm uppercase text-on-dark-panel mb-1">THE GOLD STANDARD</h3>
                  <p className="text-label text-primary">EVERY WELD INSPECTED TO AWS STANDARDS</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
