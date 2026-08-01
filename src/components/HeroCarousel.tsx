import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, ChevronLeft, ChevronRight, Dices } from 'lucide-react';
import { HERO_SLIDES } from '../data/categories';
import { useApp } from '../context/AppContext';

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setIsAIFinderOpen, setIsCorporateModalOpen, setActiveTab } = useApp();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handleCtaClick = (action: string) => {
    if (action === 'ai-finder') {
      setIsAIFinderOpen(true);
      setActiveTab('ai-finder');
    } else if (action === 'corporate') {
      setIsCorporateModalOpen(true);
    } else {
      setActiveTab('shop');
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto my-6 px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white min-h-[380px] sm:min-h-[440px] flex items-center shadow-2xl border border-slate-800">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center opacity-40 scale-105 transition-all duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        {/* Slide Content */}
        <div className="relative z-10 max-w-2xl px-6 sm:px-12 py-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold tracking-wide backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>{slide.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif tracking-tight text-white leading-tight">
            {slide.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            {slide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => handleCtaClick(slide.action)}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-full shadow-lg shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => { setIsAIFinderOpen(true); setActiveTab('ai-finder'); }}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-sm px-5 py-3.5 rounded-full border border-amber-500/50 backdrop-blur-md transition hover:scale-105"
            >
              <Dices className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>🎲 Surprise Me! AI</span>
            </button>

            <button
              onClick={() => { setIsAIFinderOpen(true); }}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-5 py-3.5 rounded-full border border-white/20 backdrop-blur-md transition"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Same-Day 2-Hour Delivery</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-4 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              Custom Laser Engraving
            </span>
            <span>•</span>
            <span>Gold Foil Packaging</span>
            <span>•</span>
            <span>Personalized Card Included</span>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-slate-200 border border-slate-700 backdrop-blur-md transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5 px-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${idx === currentSlide ? 'w-6 bg-amber-500' : 'w-2 bg-slate-600'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-slate-200 border border-slate-700 backdrop-blur-md transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
