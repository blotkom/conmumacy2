import React, { useState, useEffect } from 'react';
import { MorphingHero } from './MorphingHero';
import { Reveal } from './Reveal';
import { ArrowRightIcon } from './Icons';

const slides = [
  {
    id: 0,
    shape: 'sphere' as const,
    subtitle: 'Consultancy Services',
    title: 'Expert AI Strategy',
    description: 'Expert guidance on AI strategies and implementation for various industries. We help you navigate the complex landscape of artificial intelligence.',
    tags: ['Strategy', 'Implementation', 'Optimization']
  },
  {
    id: 1,
    shape: 'cube' as const,
    subtitle: 'Hardware Design',
    title: 'Bespoke Fabrication',
    description: 'Tailored solutions for efficient and robust AI hardware architectures. From AI accelerators to custom communication systems.',
    tags: ['Architecture', 'Fabrication', 'Accelerators']
  },
  {
    id: 2,
    shape: 'helix' as const,
    subtitle: 'Educational Services',
    title: 'Empowering Growth',
    description: 'Comprehensive programs to educate and empower individuals in AI technologies. Assistance in deploying AI solutions effectively.',
    tags: ['Training', 'Workshops', 'Development']
  }
];

export const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto-rotate
  useEffect(() => {
    const duration = 6000; // 6 seconds per slide
    const interval = 50;
    const steps = duration / interval;
    
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
            setCurrentSlide(c => (c + 1) % slides.length);
            return 0;
        }
        return prev + (100 / steps);
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const activeSlide = slides[currentSlide];

  return (
    <div className="w-full relative bg-white overflow-hidden min-h-[95vh] flex flex-col pt-16 md:pt-0">
      
      {/* 3D Background Container */}
      <div className="absolute inset-0 z-0">
        <MorphingHero shape={activeSlide.shape} />
        {/* Adjusted Gradients for better visibility and cleaner look */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/40 to-white/5 z-10 pointer-events-none md:via-white/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
      </div>

      <div className="relative z-20 max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 flex-1 flex flex-col justify-center">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center h-full mt-8 md:mt-0">
            {/* Text Content - Spans 7 cols on Desktop */}
            <div className="md:col-span-7 space-y-10">
                {/* REMOVED BADGES AS REQUESTED */}
                
                <Reveal key={`title-${activeSlide.id}`} delay={100}>
                    <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter text-black leading-[0.85]">
                        {activeSlide.title.split(' ').map((word, i) => (
                            <span key={i} className="block">{word}</span>
                        ))}
                    </h1>
                </Reveal>

                <Reveal key={`desc-${activeSlide.id}`} delay={200}>
                    <p className="text-xl md:text-2xl text-gray-800 max-w-lg leading-relaxed font-light tracking-tight">
                        {activeSlide.description}
                    </p>
                </Reveal>

                <Reveal key={`tags-${activeSlide.id}`} delay={300}>
                     <div className="flex flex-wrap gap-3 mb-8">
                        {activeSlide.tags.map(tag => (
                            <span key={tag} className="text-xs font-bold border-2 border-black text-black px-4 py-1.5 rounded-full uppercase tracking-widest hover:bg-black hover:text-white transition-colors cursor-default">
                                {tag}
                            </span>
                        ))}
                     </div>
                </Reveal>

                <Reveal delay={400}>
                    <div className="flex gap-4">
                         <button className="bg-black text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-gray-800 transition-all flex items-center gap-3 group shadow-xl hover:shadow-2xl hover:-translate-y-1">
                            Explore Service
                            <span className="group-hover:translate-x-1 transition-transform">
                                <ArrowRightIcon />
                            </span>
                        </button>
                    </div>
                </Reveal>
            </div>

            {/* Carousel Controls - Spans 5 cols on Desktop */}
            <div className="hidden md:flex md:col-span-5 flex-col items-end justify-center space-y-6 pr-4">
                {slides.map((slide, idx) => (
                    <button 
                        key={slide.id}
                        onClick={() => { setCurrentSlide(idx); setProgress(0); }}
                        className={`group flex items-center gap-6 transition-all duration-500 w-full justify-end ${currentSlide === idx ? 'opacity-100 translate-x-0' : 'opacity-30 hover:opacity-60 translate-x-4'}`}
                    >
                        <div className="text-right">
                             <span className="block text-2xl font-bold tracking-tight">
                                {slide.subtitle.split(' ')[0]} 
                            </span>
                             <span className="block text-sm text-gray-500 uppercase tracking-widest font-medium">
                                {slide.subtitle.split(' ').slice(1).join(' ')}
                            </span>
                        </div>
                        <div className="relative w-1.5 h-16 bg-gray-200 rounded-full overflow-hidden">
                             {currentSlide === idx && (
                                <div 
                                    className="absolute top-0 left-0 w-full bg-black transition-all duration-100 ease-linear"
                                    style={{ height: `${progress}%` }}
                                />
                             )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
      </div>
      
      {/* Mobile Progress Indicator */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 h-1.5 bg-gray-100">
         <div 
            className="h-full bg-black transition-all duration-100 ease-linear"
            style={{ width: `${((currentSlide * 100) + progress) / slides.length}%` }}
         />
      </div>
    </div>
  );
};
