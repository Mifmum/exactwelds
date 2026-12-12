import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, MapPin, SplitSquareHorizontal, Images } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { generateWorkSchema } from '../lib/schema';
import { buttonVariants } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { gallery, type GalleryProject, type ProjectCategory } from '../content/gallery';
import { cn } from '../lib/cn';

const categories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'before-after', label: 'Before & After' },
  { id: 'trucks', label: 'Trucks' },
  { id: 'trailers', label: 'Trailers' },
  { id: 'equipment', label: 'Equipment' },
  { id: 'fabrication', label: 'Fabrication' }
];

function BeforeAfterViewer({ beforeSrc, afterSrc, alt }: { beforeSrc: string; afterSrc: string; alt: string }) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="relative w-full h-full select-none bg-dark-panel flex items-center justify-center overflow-hidden">
      {/* After image (base) */}
      <img
        src={afterSrc}
        alt={`${alt} — After repair`}
        className="w-full h-full object-contain pointer-events-none"
      />

      {/* Before image (clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={`${alt} — Before repair`}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-on-primary shadow-[0_0_10px_rgba(0,0,0,0.7)] pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary text-on-primary shadow-modal flex items-center justify-center border-2 border-on-primary">
          <SplitSquareHorizontal size={18} />
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 bg-dark-panel/85 text-on-dark-panel px-3 py-1 rounded-sm text-label pointer-events-none">
        BEFORE
      </span>
      <span className="absolute top-4 right-4 bg-primary/90 text-on-primary px-3 py-1 rounded-sm text-label pointer-events-none">
        AFTER
      </span>

      {/* Interactive range input overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={sliderPos}
        onChange={(e) => setSliderPos(Number(e.target.value))}
        aria-label="Slide to compare before and after repair"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />

      {/* Quick toggle bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-dark-panel/90 backdrop-blur-sm p-1 rounded-full border border-on-dark-panel/15">
        <button
          type="button"
          onClick={() => setSliderPos(92)}
          className={cn(
            'px-3 py-1 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider transition-colors',
            sliderPos > 75 ? 'bg-on-dark-panel text-dark-panel' : 'text-on-dark-panel/75 hover:text-on-dark-panel'
          )}
        >
          Before
        </button>
        <button
          type="button"
          onClick={() => setSliderPos(50)}
          className={cn(
            'px-3 py-1 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider transition-colors',
            sliderPos >= 25 && sliderPos <= 75 ? 'bg-primary text-on-primary' : 'text-on-dark-panel/75 hover:text-on-dark-panel'
          )}
        >
          Split
        </button>
        <button
          type="button"
          onClick={() => setSliderPos(8)}
          className={cn(
            'px-3 py-1 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider transition-colors',
            sliderPos < 25 ? 'bg-on-dark-panel text-dark-panel' : 'text-on-dark-panel/75 hover:text-on-dark-panel'
          )}
        >
          After
        </button>
      </div>
    </div>
  );
}

export function Work() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  // 'split' shows interactive before/after when available; a number indexes into processPhotos
  const [activeMediaView, setActiveMediaView] = useState<'split' | number>('split');

  const filteredGallery = activeCategory === 'all'
    ? gallery
    : gallery.filter(p => p.categories.includes(activeCategory));

  const selectedProject: GalleryProject | null =
    selectedIndex !== null ? filteredGallery[selectedIndex] ?? null : null;

  // Reset media sub-view whenever switching projects
  useEffect(() => {
    if (selectedProject) {
      setActiveMediaView(selectedProject.beforeImage ? 'split' : 0);
    }
  }, [selectedProject?.id]);

  const getCategoryCount = (catId: 'all' | ProjectCategory) =>
    catId === 'all' ? gallery.length : gallery.filter(p => p.categories.includes(catId)).length;

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedIndex(null);
        if (e.key === 'ArrowRight') {
          setSelectedIndex((prev) =>
            prev !== null ? (prev + 1) % filteredGallery.length : null
          );
        }
        if (e.key === 'ArrowLeft') {
          setSelectedIndex((prev) =>
            prev !== null ? (prev - 1 + filteredGallery.length) % filteredGallery.length : null
          );
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedIndex, filteredGallery.length]);

  const activeProcessPhoto =
    selectedProject?.processPhotos && typeof activeMediaView === 'number'
      ? selectedProject.processPhotos[activeMediaView]
      : null;

  return (
    <>
      <SeoHead
        title="Our Work - Welding Portfolio | Structural Repair & Fabrication | Exact Welds Toledo"
        description="Recent mobile welding, structural repair, and custom fabrication projects from Exact Welds across Toledo and Northwest Ohio. Trucks, trailers, marine skegs, equipment, and custom metalwork."
        jsonLd={generateWorkSchema()}
      />

      <main className="pb-24 lg:pb-0 pt-[72px]">
        {/* Header */}
        <section className="py-16 lg:py-24 max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-label text-primary block mb-4">PORTFOLIO OF PRECISION</span>
              <h1 className="display-xl uppercase">
                <span className="text-on-background block">PROVEN IN</span>
                <span className="text-primary block">THE FIELD.</span>
              </h1>
            </div>
            <p className="body-base text-on-surface-variant max-w-md">
              Real field repairs, chassis rebuilds, and custom fabrications across Toledo and Northwest Ohio. Tap any project to inspect full uncropped welds and step-by-step build photos.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map(cat => {
              const count = getCategoryCount(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedIndex(null);
                  }}
                  className={cn(
                    "px-5 py-2.5 rounded-full text-sm font-sans font-semibold transition-colors inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    activeCategory === cat.id
                      ? "bg-primary text-on-primary shadow-card"
                      : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low border border-outline/60"
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "mono-sm text-[11px] px-1.5 py-0.5 rounded-full",
                      activeCategory === cat.id
                        ? "bg-on-primary/20 text-on-primary"
                        : "bg-surface-container text-on-surface-muted"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGallery.map((project, idx) => (
              <div
                key={project.id}
                onClick={() => setSelectedIndex(idx)}
                className="group cursor-pointer bg-surface-container-lowest rounded-sm shadow-card hover:shadow-raised transition-all duration-300 overflow-hidden flex flex-col h-full border border-outline/40"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedIndex(idx)}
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
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-2.5 py-1 rounded-sm text-[11px] font-sans font-bold uppercase tracking-wider shadow-card">
                        <SplitSquareHorizontal size={12} />
                        Before &amp; After
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Tag variant="secondary" className="bg-surface-container-lowest/95 backdrop-blur-sm">
                      {project.material}
                    </Tag>
                  </div>
                  {project.processPhotos && project.processPhotos.length > 2 && (
                    <div className="absolute bottom-3 right-3">
                      <span className="inline-flex items-center gap-1.5 bg-dark-panel/85 text-on-dark-panel backdrop-blur-sm px-2.5 py-1 rounded-sm text-[11px] font-sans font-semibold uppercase tracking-wider">
                        <Images size={12} className="text-primary" />
                        {project.processPhotos.length} Photos
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 relative flex-1 flex flex-col">
                  <div className="absolute top-0 left-0 right-0 h-0 bg-primary transition-all duration-300 group-hover:h-[3px]" />
                  <h3 className="display-sm uppercase mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="body-sm text-on-surface-variant line-clamp-2 mb-4">
                    {project.result}
                  </p>
                  <div className="mt-auto pt-4 border-t border-outline/40 flex items-center justify-between gap-2">
                    <span className="mono-sm text-on-surface-variant">{project.descriptor}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-on-surface-muted shrink-0">
                      <MapPin size={12} className="text-primary" />
                      {project.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-surface-container-low py-20 lg:py-32">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="bg-surface-container-lowest p-8 lg:p-16 rounded-sm shadow-card flex flex-col lg:flex-row items-center justify-between gap-8 border border-outline/40">
              <div className="max-w-xl text-center lg:text-left">
                <h2 className="display-md uppercase mb-4">NEED WORK LIKE THIS?</h2>
                <p className="body-base text-on-surface-variant">
                  Our team delivers technical precision for industrial, commercial, and custom fabrication needs. Send a photo of your job for a fast quote.
                </p>
              </div>
              <Link to="/quote" className={buttonVariants({ variant: 'primary' })}>
                GET A FREE QUOTE
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedProject && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="absolute inset-0 bg-dark-panel/85 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
          />
          <div className="relative w-full max-w-6xl bg-surface-container-lowest rounded-md shadow-modal flex flex-col lg:flex-row overflow-hidden max-h-[92vh]">
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-30 w-10 h-10 bg-dark-panel/80 text-on-dark-panel backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary"
              aria-label="Close modal"
            >
              <X size={22} />
            </button>

            {/* Left column: Uncropped photo stage + step-by-step build strip */}
            <div className="w-full lg:w-3/5 flex flex-col bg-dark-panel shrink-0">
              <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[520px] flex items-center justify-center">
                {selectedProject.beforeImage && activeMediaView === 'split' ? (
                  <BeforeAfterViewer
                    beforeSrc={selectedProject.beforeImage}
                    afterSrc={selectedProject.image}
                    alt={selectedProject.title}
                  />
                ) : (
                  <>
                    <img
                      src={activeProcessPhoto ? activeProcessPhoto.src : selectedProject.image}
                      alt={activeProcessPhoto ? `${selectedProject.title} — ${activeProcessPhoto.label}` : selectedProject.title}
                      className="w-full h-full object-contain"
                    />
                    {activeProcessPhoto && (
                      <span className="absolute bottom-4 left-4 bg-dark-panel/85 text-on-dark-panel px-3 py-1.5 rounded-sm text-label border border-on-dark-panel/15">
                        {activeProcessPhoto.label}
                      </span>
                    )}
                  </>
                )}

                {/* Prev / Next project navigation */}
                {filteredGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex - 1 + filteredGallery.length) % filteredGallery.length)
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-panel/75 text-on-dark-panel hover:bg-primary transition-colors flex items-center justify-center"
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % filteredGallery.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-panel/75 text-on-dark-panel hover:bg-primary transition-colors flex items-center justify-center"
                      aria-label="Next project"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              {/* Step-by-step build thumbnail strip */}
              {selectedProject.processPhotos && selectedProject.processPhotos.length > 1 && (
                <div className="border-t border-on-dark-panel/10 bg-dark-panel px-4 py-3 flex items-center gap-2 overflow-x-auto">
                  {selectedProject.beforeImage && (
                    <button
                      type="button"
                      onClick={() => setActiveMediaView('split')}
                      className={cn(
                        'shrink-0 h-14 px-3 rounded-sm border text-[11px] font-sans font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors',
                        activeMediaView === 'split'
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-on-dark-panel/20 bg-on-dark-panel/5 text-on-dark-panel/80 hover:border-on-dark-panel/50'
                      )}
                    >
                      <SplitSquareHorizontal size={14} />
                      <span>Before/After</span>
                    </button>
                  )}
                  {selectedProject.processPhotos.map((step, i) => (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => setActiveMediaView(i)}
                      className={cn(
                        'shrink-0 relative w-20 h-14 rounded-sm overflow-hidden border-2 transition-all',
                        activeMediaView === i
                          ? 'border-primary ring-1 ring-primary'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      )}
                      title={step.label}
                    >
                      <img src={step.src} alt={step.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right column: Details */}
            <div className="w-full lg:w-2/5 p-6 sm:p-8 lg:p-10 overflow-y-auto flex flex-col">
              <div className="mb-6">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Tag variant="primary">{selectedProject.material}</Tag>
                  <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-on-surface-variant">
                    <MapPin size={13} className="text-primary" />
                    {selectedProject.location}
                  </span>
                </div>
                <h2 className="display-sm uppercase mb-1">{selectedProject.title}</h2>
                <p className="mono-sm text-on-surface-variant">{selectedProject.descriptor}</p>
              </div>

              <div className="space-y-5 mb-8 flex-1">
                <div>
                  <h4 className="text-label text-primary mb-1.5">THE PROBLEM</h4>
                  <p className="body-sm text-on-surface-variant">{selectedProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-label text-primary mb-1.5">WHAT ZACK DID</h4>
                  <p className="body-sm text-on-surface-variant">{selectedProject.solution}</p>
                </div>
                <div>
                  <h4 className="text-label text-primary mb-1.5">THE RESULT</h4>
                  <p className="body-sm text-on-surface-variant">{selectedProject.result}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-outline-variant/40 mt-auto flex flex-col gap-3">
                <Link
                  to={`/quote?service=${selectedProject.jobType}&ref=${selectedProject.id}`}
                  className={cn(buttonVariants({ variant: 'primary' }), "w-full text-center")}
                >
                  NEED WORK LIKE THIS?
                </Link>
                <p className="text-center text-xs text-on-surface-muted mono-sm">
                  {selectedIndex + 1} / {filteredGallery.length} — Use arrow keys to browse projects
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
