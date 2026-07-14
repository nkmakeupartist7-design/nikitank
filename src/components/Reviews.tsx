import React, { useState, useEffect } from 'react';
import { INITIAL_TESTIMONIALS } from '../data';
import { TestimonialItem } from '../types';
import { Star, ChevronLeft, ChevronRight, ThumbsUp } from 'lucide-react';

export default function Reviews() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Feedback form state
  const [selectedRating, setSelectedRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientLocation, setClientLocation] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);

  // Load testimonials from localStorage or initial data
  useEffect(() => {
    const saved = localStorage.getItem('nk_testimonials');
    if (saved) {
      try {
        setTestimonials(JSON.parse(saved));
      } catch (e) {
        setTestimonials(INITIAL_TESTIMONIALS);
      }
    } else {
      setTestimonials(INITIAL_TESTIMONIALS);
    }
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Submit Feedback Handler
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating === 0) {
      alert("Please select a star rating first.");
      return;
    }
    if (!clientName.trim() || !feedbackText.trim()) {
      alert("Please enter both your name and feedback.");
      return;
    }

    const newTestimonial: TestimonialItem = {
      id: `user-${Date.now()}`,
      name: clientName,
      rating: selectedRating,
      text: feedbackText,
      location: clientLocation.trim() ? clientLocation : 'Satara Client',
      date: new Date().toISOString().split('T')[0],
      isUserSubmitted: true
    };

    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem('nk_testimonials', JSON.stringify(updated));
    
    // Reset states
    setClientName('');
    setClientLocation('');
    setFeedbackText('');
    setSelectedRating(0);
    setIsSubmitted(true);
    setActiveIndex(0); // Move to the newly added review!

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white overflow-hidden border-b border-nude-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-nude-400 font-medium">Kind Words</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-nude-950 mt-2 mb-4">
            Bridal & Client Testimonials
          </h2>
          <p className="text-sm text-nude-800 font-light leading-relaxed">
            Read inspiring stories and experiences from NK brides and clients who transformed their big day with Nikita.
          </p>
        </div>

        {/* Two Column Layout: Slide Testimonials on Left, Feedback Submission Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Carousel Showcase */}
          <div className="lg:col-span-7 bg-nude-50/50 rounded-3xl p-8 sm:p-12 border border-nude-100 flex flex-col justify-between min-h-[380px] relative">
            <div className="absolute top-6 left-6 text-nude-200 font-serif text-7xl leading-none select-none pointer-events-none">
              “
            </div>
            
            <div className="relative z-10">
              {testimonials.length > 0 ? (
                <div className="transition-opacity duration-500">
                  {/* Rating Stars */}
                  <div className="flex space-x-1 mb-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${
                          i < testimonials[activeIndex].rating 
                            ? 'text-goldBright fill-goldBright' 
                            : 'text-nude-200'
                        }`} 
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="font-serif text-lg sm:text-xl text-nude-950 leading-relaxed italic mb-8 min-h-[120px]">
                    "{testimonials[activeIndex].text}"
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-nude-200 flex items-center justify-center font-serif text-nude-950 font-bold uppercase text-sm">
                      {testimonials[activeIndex].name.charAt(0)}
                    </div>
                    <div>
                      <span className="text-sm font-semibold tracking-wider text-nude-950 block">
                        {testimonials[activeIndex].name}
                      </span>
                      <span className="text-[11px] uppercase tracking-widest text-nude-400 font-medium">
                        {testimonials[activeIndex].location}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-nude-400 italic">No reviews submitted yet.</p>
              )}
            </div>

            {/* Slide Navigator */}
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-nude-100/60">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-nude-200 text-nude-950 hover:bg-nude-950 hover:text-white transition-all flex items-center justify-center"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-nude-400 font-medium">
                {activeIndex + 1} / {testimonials.length}
              </span>
              <button 
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-nude-200 text-nude-950 hover:bg-nude-950 hover:text-white transition-all flex items-center justify-center"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Star Feedback Submission */}
          <div className="lg:col-span-5 bg-white p-8 sm:p-10 rounded-3xl shadow-xs border border-nude-100 flex flex-col">
            <h3 className="font-serif text-2xl text-nude-950 mb-1 font-medium">
              Client Connection
            </h3>
            <p className="text-nude-400 text-xs tracking-wider mb-6 font-light uppercase">
              Your experience shapes our vision
            </p>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              {/* Star rating selector */}
              <div className="flex flex-col gap-1.5 mb-2">
                <span className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold">
                  How was your makeover? *
                </span>
                <div id="star-rating" className="flex gap-2">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const value = i + 1;
                    const isActive = value <= (hoveredRating || selectedRating);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedRating(value)}
                        onMouseEnter={() => setHoveredRating(value)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="star-btn focus:outline-none transition-transform active:scale-120"
                        aria-label={`Rate ${value} stars`}
                      >
                        <Star 
                          className={`w-7 h-7 cursor-pointer transition-all ${
                            isActive 
                              ? 'text-goldBright fill-goldBright scale-110' 
                              : 'text-nude-200 hover:text-goldBright/50'
                          }`} 
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name Input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold" htmlFor="review-name">
                  Your Name *
                </label>
                <input 
                  type="text" 
                  id="review-name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex. Priya S."
                  className="w-full bg-nude-50/50 border border-nude-100 focus:border-goldAccent rounded-xl px-4 py-3 text-xs text-nude-950 focus:outline-none transition-all"
                  required
                />
              </div>

              {/* Location Input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold" htmlFor="review-loc">
                  Location (City or Event)
                </label>
                <input 
                  type="text" 
                  id="review-loc"
                  value={clientLocation}
                  onChange={(e) => setClientLocation(e.target.value)}
                  placeholder="Ex. Satara Bride, Pune Client"
                  className="w-full bg-nude-50/50 border border-nude-100 focus:border-goldAccent rounded-xl px-4 py-3 text-xs text-nude-950 focus:outline-none transition-all"
                />
              </div>

              {/* Text Area */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold" htmlFor="review-text">
                  Your Review *
                </label>
                <textarea 
                  id="review-text"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  rows={3} 
                  placeholder="Share your thoughts with Nikita..."
                  className="w-full bg-nude-50/50 border border-nude-100 focus:border-goldAccent rounded-xl px-4 py-3 text-xs text-nude-950 focus:outline-none transition-all h-24 resize-none"
                  required
                ></textarea>
              </div>

              {/* Success Notification */}
              {isSubmitted && (
                <div className="p-3 bg-green-50 border border-green-100 text-green-800 text-xs rounded-xl flex items-center gap-2 animate-fadeIn">
                  <ThumbsUp className="w-4 h-4 shrink-0 text-green-600" />
                  Review submitted successfully! Thank you for supporting NK Artistry.
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full bg-nude-950 text-white text-xs font-semibold tracking-widest uppercase py-3.5 rounded-xl hover:bg-goldAccent transition-all duration-300 shadow-xs"
              >
                Send Review
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
