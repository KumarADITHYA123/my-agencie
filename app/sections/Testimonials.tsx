import React from 'react';

export default function Testimonials() {
  return (
    <section className="bg-[#080300] py-20 w-full relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        <span className="text-orange-500 uppercase tracking-wider text-sm font-semibold mb-4 block text-center">TESTIMONIALS</span>
        <h2 className="text-white font-sans font-bold text-center mb-16" style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>
          What Our Clients Say
        </h2>

        <div className="max-w-[780px] w-full mx-auto bg-[#1A0F0A] rounded-3xl p-10">
          <div className="flex gap-1 mb-6" aria-label="5 out of 5 stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} aria-hidden="true" className="w-6 h-6 text-[#F4C430]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <blockquote className="mb-8">
            <p className="text-white/85 text-base leading-relaxed">
              "As a small business owner, I was nervous about my website. But AuraDevs made the process seamless and delivered beyond expectations."
            </p>
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-[44px] h-[44px] rounded-full bg-neutral-700 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600" />
            </div>
            <cite className="not-italic">
              <div className="text-white font-semibold">Priya Sharma</div>
              <div className="text-white/60 text-sm">Founder, StartupX</div>
            </cite>
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-10" aria-label="Testimonial slides" role="tablist">
          <button role="tab" aria-selected="true" aria-label="Go to slide 1" className="w-3 h-3 rounded-full bg-orange-500 transition-colors" />
          <button role="tab" aria-selected="false" aria-label="Go to slide 2" className="w-3 h-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors" />
          <button role="tab" aria-selected="false" aria-label="Go to slide 3" className="w-3 h-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors" />
        </div>
      </div>
    </section>
  );
}
