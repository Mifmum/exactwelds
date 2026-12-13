import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, FileCheck } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { generatePersonSchema } from '../lib/schema';
import { Card } from '../components/ui/Card';
import { siteConfig } from '../config/siteConfig';
import aboutHeroImg from '../assets/gallery/img-about-hero.jpg';


export function About() {
  return (
    <>
      <SeoHead 
        title={siteConfig.seo.pages.about.title}
        description={siteConfig.seo.pages.about.description}
        jsonLd={generatePersonSchema()}
      />

      <main className="pb-24 lg:pb-0 pt-[72px]">
        {/* Hero */}
        <section className="py-16 lg:py-24 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="display-xl uppercase max-w-5xl mx-auto">
            <span className="text-on-background">MEET {siteConfig.owner.fullName.toUpperCase()} – </span>
            <span className="text-primary">OWNER OF {siteConfig.company.name.toUpperCase()}</span>
          </h1>
        </section>

        {/* Hero Photo */}
        <section className="w-full h-[400px] lg:h-[600px]">
          <img
            src={aboutHeroImg}
            alt={`${siteConfig.owner.fullName} welding structural steel`}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </section>

        {/* Verified Authority */}
        <section className="py-20 lg:py-32 bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
              <h2 className="display-lg uppercase">VERIFIED AUTHORITY</h2>
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-surface-container-lowest shadow-card text-label text-on-surface-variant">
                <ShieldCheck size={16} className="text-primary mr-2" />
                {siteConfig.credentials.licensedStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center flex flex-col items-center">
                <Award size={32} className="text-primary mb-6" />
                <h3 className="display-sm uppercase mb-4">{siteConfig.credentials.awsTitle}</h3>
                <p className="body-sm text-on-surface-variant">
                  {siteConfig.credentials.awsDetail}
                </p>
              </Card>
              <Card className="text-center flex flex-col items-center">
                <ShieldCheck size={32} className="text-primary mb-6" />
                <h3 className="display-sm uppercase mb-4">{siteConfig.credentials.bbbLabel.toUpperCase()}</h3>
                <p className="body-sm text-on-surface-variant">
                  Accredited {siteConfig.credentials.bbbAccreditedDisplay}<br/>{siteConfig.credentials.bbbRating}
                </p>
              </Card>
              <Card className="text-center flex flex-col items-center">
                <FileCheck size={32} className="text-primary mb-6" />
                <h3 className="display-sm uppercase mb-4">{siteConfig.credentials.insuranceTitle}</h3>
                <p className="body-sm text-on-surface-variant">
                  {siteConfig.credentials.insuranceDetail}
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* The Code I Work By */}
        <section className="py-20 lg:py-32 bg-dark-panel text-on-dark-panel">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="display-lg uppercase mb-6">{siteConfig.operatingPrinciples.heading}</h2>
                <p className="body-lg text-on-dark-panel/80">
                  {siteConfig.operatingPrinciples.intro}
                </p>
              </div>
              
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {siteConfig.operatingPrinciples.items.map((principle) => (
                  <div key={principle.number} className="bg-surface-container-lowest/5 p-8 rounded-sm border border-on-dark-panel/15">
                    <span className="mono-md text-primary block mb-4">{principle.number}</span>
                    <h3 className="display-sm uppercase mb-4">{principle.title}</h3>
                    <p className="body-base text-on-dark-panel/75">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Coverage */}
        <section className="py-20 lg:py-32 max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0 w-full bg-surface-container-low rounded-sm flex items-center justify-center overflow-hidden">
              {/* Abstract Map Graphic */}
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  <circle cx="50%" cy="50%" r="20%" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="50%" cy="50%" r="40%" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              </div>
              <div className="relative z-10 w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(173,44,0,0.8)]" />
              </div>
            </div>

            <div>
              <h2 className="display-lg uppercase mb-6">MOBILE COVERAGE</h2>
              <p className="body-lg text-on-surface-variant mb-10">
                {siteConfig.location.mobileCoverageIntro}
              </p>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-12">
                {siteConfig.location.cities.map(city => (
                  <div key={city} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-label text-on-background">{city}</span>
                  </div>
                ))}
              </div>

              <div className="inline-flex items-center gap-3 px-4 py-3 bg-surface-container-low rounded-sm">
                <ShieldCheck size={20} className="text-primary" />
                <span className="text-label text-on-background">EMERGENCY SERVICE AVAILABLE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-primary text-on-primary py-20 lg:py-32 text-center">
          <div className="max-w-4xl mx-auto px-6 lg:px-12">
            <h2 className="display-xl uppercase mb-6">WORK WITH {siteConfig.owner.firstName.toUpperCase()} – GET A FREE QUOTE</h2>
            <p className="body-lg text-on-primary/90 mb-12">
              Ready for technical precision? Call or message now to discuss your project requirements and get a professional estimate.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/quote" className="bg-surface-container-lowest text-primary hover:bg-surface-container-low h-14 px-8 inline-flex items-center justify-center rounded-sm font-sans font-bold uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-container-lowest">
                START YOUR PROJECT
              </Link>
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="bg-transparent border-2 border-on-primary text-on-primary hover:bg-on-primary hover:text-primary h-14 px-8 inline-flex items-center justify-center rounded-sm font-sans font-bold uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-container-lowest">
                CALL {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
