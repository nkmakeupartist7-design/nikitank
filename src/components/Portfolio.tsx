import React, { useState, useEffect } from 'react';
import { PORTFOLIO_ITEMS, getDriveUrl, getThumbnailUrl } from '../data';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

type CategoryFilter = 'all' | 'bridal' | 'engagement' | 'party' | 'reception' | 'before-after';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filtered items based on tab selection
  const filteredItems = activeCategory === 'all' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

  const TABS: { label: string; value: CategoryFilter }[] = [
    { label: 'All Looks', value: 'all' },
    { label: 'Bridal Makeup', value: 'bridal' },
    { label: 'Engagement', value: 'engagement' },
    { label: 'Party Glam', value: 'party' },
    { label: 'Reception', value: 'reception' },
    { label: 'Before & After', value: 'before-after' }
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-nude-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-nude-400 font-medium">The Signature Collection</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-nude-950 mt-2 luxury-line">
            Our Signature Transformations
          </h2>
          <p className="text-sm text-nude-800 font-light mt-4">
            Witness the striking, flawless, and ultra-high-definition aesthetics handcrafted by Nikita.
          </p>
        </div>

        {/* Portfolio Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveCategory(tab.value);
                setLightboxIndex(null); // Reset lightbox mapping
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
                activeCategory === tab.value
                  ? 'bg-nude-950 text-white shadow-md'
                  : 'bg-white text-nude-950 hover:bg-nude-100 border border-nude-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, index) => {
            const displayUrl = getDriveUrl(item.imageSrc);
            const thumbUrl = getThumbnailUrl(item.imageSrc);

            return (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-nude-200 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                {/* Image */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  src={displayUrl}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src !== thumbUrl) {
                      target.src = thumbUrl;
                    }
                  }}
                />

                {/* Dark Gradient Overlay & Labels */}
                <div className="absolute inset-0 bg-gradient-to-t from-nude-950/80 via-nude-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] uppercase tracking-widest text-nude-200 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md">
                      {item.category.replace('-', ' ')}
                    </span>
                    <h4 className="font-serif text-xl text-white mt-3 font-medium">
                      {item.title}
                    </h4>
                    <p className="text-xs text-nude-100 font-light mt-1">
                      {item.description}
                    </p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal Overlay */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div 
          className="fixed inset-0 bg-nude-950/95 z-[100] flex items-center justify-center p-4 transition-all animate-fadeIn"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-goldAccent hover:scale-110 transition-all p-2 rounded-full bg-white/10"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white hover:scale-110 p-3 rounded-full bg-white/5 hover:bg-white/15 transition-all z-10"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Main Image Container */}
          <div 
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()} // Stop closing lightbox when clicking image
          >
            <img 
              id="lightbox-image" 
              className="max-w-full max-h-[70vh] rounded-lg shadow-2xl object-contain border border-white/10" 
              src={getDriveUrl(filteredItems[lightboxIndex].imageSrc)} 
              alt={filteredItems[lightboxIndex].title}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const thumb = getThumbnailUrl(filteredItems[lightboxIndex].imageSrc);
                if (target.src !== thumb) {
                  target.src = thumb;
                }
              }}
            />
            
            <span className="text-xs uppercase tracking-widest text-goldAccent font-semibold mt-4">
              {filteredItems[lightboxIndex].category.replace('-', ' ')}
            </span>
            <h5 className="text-white font-serif text-xl sm:text-2xl mt-1 tracking-wide text-center font-medium">
              {filteredItems[lightboxIndex].title}
            </h5>
            <p className="text-xs text-nude-200 font-light mt-1 text-center max-w-md">
              {filteredItems[lightboxIndex].description}
            </p>
          </div>

          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white hover:scale-110 p-3 rounded-full bg-white/5 hover:bg-white/15 transition-all z-10"
            aria-label="Next Image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </section>
  );
}
