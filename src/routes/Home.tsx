import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Tag, ArrowRight, Wrench, SplitSquareHorizontal, MapPin } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { generateLocalBusinessSchema } from '../lib/schema';
import { TrustBar } from '../components/layout/TrustBar';
import { buttonVariants } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Tag as UiTag } from '../components/ui/Tag';
import { siteConfig } from '../config/siteConfig';
import { gallery } from '../content/gallery';
import { cn } from '../lib/cn';

import heroImg from '../assets/gallery/hero.jpg';
import residentialImg from '../assets/gallery/service-mobile-welding.jpg';
import commercialImg from '../assets/gallery/img-about-hero.jpg';

const valuePropIcons = {
  truck: Truck,
  shield: ShieldCheck,
  tag: Tag,
} as const;

export function Home() {
  const featuredWork = gallery.slice(0, 3);

  return (
    <>
      <SeoHead
        title={siteConfig.seo.pages.home.title}
        description={siteConfig.seo.pages.home.description}
        jsonLd={generateLocalBusinessSchema()}
      />

      <main className="pb-24 lg:pb-0">
        {/* Hero Section */}
        <section className="pt-28 pb-16 lg:pt-36 lg:pb-28 px-6 lg:px-12 max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-7">
              <div className="inline-flex items-center gap-2.5 w-fit bg-surface-container px-3.5 py-1.5 rounded-sm border border-outline/60">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-label text-on-background">{siteConfig.company.heroBadge}</span>
              </div>
              <h1 className="display-xl lg:display-2xl uppercase">
                <span className="text-on-background block">{siteConfig.company.heroHeadlineLine1}</span>
                <span className="text-primary block">{siteConfig.company.heroHeadlineLine2}</span>
              </h1>
              <p className="body-lg text-on-surface-variant max-w-xl">
                {siteConfig.company.heroSubheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-1">
                <Link to="/quote" className={buttonVariants({ variant: 'primary' })}>
                  GET A FREE QUOTE
                </Link>
                <a href={`tel:${siteConfig.contact.phoneE164}`} className={buttonVariants({ variant: 'secondary' })}>
                  CALL {siteConfig.contact.phone}
                </a>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImg}
                alt="Welder working with bright sparks"
                className="w-full h-[380px] lg:h-[580px] object-cover rounded-sm shadow-raised"
                loading="eager"
              />
              <div className="absolute bottom-4 left-4 lg:bottom-8 lg:-left-10 bg-surface-container-lowest/95 backdrop-blur-sm p-5 lg:p-6 shadow-raised rounded-sm flex items-center gap-4 border border-outline/50">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Truck className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-label text-on-surface-variant">SERVICE TYPE</div>
                  <div className="font-sans font-bold text-on-background uppercase tracking-wide">{siteConfig.company.serviceTypeLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Value Prop Section */}
        <section className="py-20 lg:py-28 bg-surface-container">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {siteConfig.valueProps.map((prop) => {
                const Icon = valuePropIcons[prop.icon];
                return (
                  <Card key={prop.title} className="border border-outline/40">
                    <Icon className="text-primary mb-6" size={32} />
                    <h3 className="display-sm uppercase mb-4">{prop.title}</h3>
                    <p className="body-base text-on-surface-variant">
                      {prop.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Services Grid */}
        <section className="py-20 lg:py-28 max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-label text-primary block mb-3">OUR EXPERTISE</span>
              <h2 className="display-lg uppercase">PRECISION SERVICES</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 font-sans font-bold text-sm uppercase tracking-wider text-primary hover:text-primary-pressed transition-colors">
              VIEW ALL {siteConfig.services.length} SERVICES
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.coreServices.map((svc) => (
              <Link key={svc.id} to={`/services#${svc.id}`} className="block group">
                <Card interactive className="h-full flex flex-col border border-outline/50">
                  <div className="flex items-center justify-between mb-4">
                    <Wrench size={20} className="text-primary" />
                    <ArrowRight size={16} className="text-on-surface-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="display-sm uppercase mb-3 group-hover:text-primary transition-colors">{svc.title}</h3>
                  <p className="body-sm text-on-surface-variant flex-1">{svc.summary}</p>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Recent Work */}
        <section className="py-20 lg:py-28 bg-surface-container-low border-y border-outline-variant/30">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-label text-primary block mb-3">RECENT FIELD WORK</span>
                <h2 className="display-lg uppercase">PROVEN ON REAL JOBS</h2>
              </div>
              <Link to="/work" className="inline-flex items-center gap-2 font-sans font-bold text-sm uppercase tracking-wider text-primary hover:text-primary-pressed transition-colors">
                EXPLORE FULL PORTFOLIO
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredWork.map((project) => (
                <Link
                  key={project.id}
                  to="/work"
                  className="group bg-surface-container-lowest rounded-sm shadow-card hover:shadow-raised transition-all duration-300 overflow-hidden flex flex-col border border-outline/40"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-dark-panel">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={cn(
                        "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
                        project.objectPosition || "object-center"
                      )}
                      loading="lazy"
                    />
                    {project.beforeImage && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-primary text-on-primary px-2.5 py-1 rounded-sm text-[11px] font-sans font-bold uppercase tracking-wider">
                        <SplitSquareHorizontal size={12} />
                        Before & After
                      </span>
                    )}
                    <div className="absolute top-3 right-3">
                      <UiTag variant="secondary" className="bg-surface-container-lowest/95">
                        {project.material}
                      </UiTag>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="display-sm uppercase mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="mt-auto pt-3 flex items-center justify-between text-xs text-on-surface-muted">
                      <span className="mono-sm text-on-surface-variant">{project.descriptor}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} className="text-primary" />
                        {project.location}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Help */}
        <section className="py-20 lg:py-28 max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative group overflow-hidden rounded-sm shadow-card">
              <img
                src={residentialImg}
                alt="Mobile welder working on a steel frame repair"
                className="w-full h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-panel/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-surface-container-lowest p-7 shadow-raised rounded-sm">
                <h3 className="display-sm uppercase mb-3">HOMEOWNERS AND DIYERS</h3>
                <p className="body-base text-on-surface-variant mb-5">
                  {siteConfig.company.residentialAudienceCopy}
                </p>
                <Link to="/services" className={buttonVariants({ variant: 'tertiary' })}>
                  RESIDENTIAL SUPPORT
                </Link>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-sm shadow-card">
              <img
                src={commercialImg}
                alt="Industrial structural welding in progress"
                className="w-full h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-panel/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-surface-container-lowest p-7 shadow-raised rounded-sm">
                <h3 className="display-sm uppercase mb-3">COMMERCIAL AND INDUSTRIAL</h3>
                <p className="body-base text-on-surface-variant mb-5">
                  {siteConfig.company.commercialAudienceCopy}
                </p>
                <Link to="/work" className={buttonVariants({ variant: 'tertiary' })}>
                  VIEW OUR WORK
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Proof Block - Dark Panel */}
        <section className="bg-dark-panel py-20 lg:py-28 text-on-dark-panel">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <span className="text-label text-primary block mb-4">{siteConfig.company.proofEyebrow}</span>
            <h2 className="display-lg uppercase mb-6">{siteConfig.company.proofHeading}</h2>
            <p className="body-lg text-on-dark-panel/80 mb-10">
              {siteConfig.company.proofBody}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/about" className={buttonVariants({ variant: 'outline-light' })}>
                <ShieldCheck size={18} className="text-primary mr-2" />
                MEET {siteConfig.owner.firstName.toUpperCase()} & CREDENTIALS
              </Link>
              <Link to="/reviews" className={buttonVariants({ variant: 'primary' })}>
                BBB ACCREDITED REVIEWS
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 lg:py-28 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="display-xl uppercase max-w-4xl mx-auto mb-8">
            READY TO STOP LOOKING AT THAT BROKEN THING IN YOUR GARAGE?
          </h2>
          <p className="body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
            Call us now or send a quick photo online. We&apos;ll give you a fair price and a professional finish, right at your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link to="/quote" className={buttonVariants({ variant: 'primary' })}>
              GET A FREE QUOTE
            </Link>
            <div className="flex flex-col items-center sm:items-start">
              <span className="text-label text-on-surface-variant mb-1">TALK TO A WELDER</span>
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="mono-md text-on-background hover:text-primary transition-colors text-xl">
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
