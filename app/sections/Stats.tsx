'use client';
import React, { useEffect, useState } from 'react';

export default function Stats() {
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('stats-section');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const stats = [
    { value: 50, suffix: '+', label: 'Projects Delivered', aria: '50 plus projects delivered' },
    { value: 96, suffix: '%', label: 'Client Satisfaction', aria: '96 percent client satisfaction' },
    { value: 20, suffix: '+', label: 'Happy Clients', aria: '20 plus happy clients' },
    { value: 4, suffix: '+', label: 'Years Experience', aria: '4 plus years experience' }
  ];

  return (
    <section id="stats-section" className="bg-[#080300] py-16 border-t border-b border-white/10 w-full">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div
                className="font-sans font-extrabold text-white mb-2"
                style={{ fontSize: 'clamp(40px, 5vw, 64px)' }}
                aria-label={stat.aria}
              >
                <AnimatedNumber value={stat.value} inView={inView} reducedMotion={reducedMotion} />
                <span aria-hidden="true">{stat.suffix}</span>
              </div>
              <div className="text-sm text-white/45 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedNumber({ value, inView, reducedMotion }: { value: number, inView: boolean, reducedMotion: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setCount(value);
      return;
    }

    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value, reducedMotion]);

  return <span aria-hidden="true">{count}</span>;
}
