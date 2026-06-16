import React from 'react';

export default function Works() {
  const projects = ['Ryzz', 'EcoMint', 'Eve AI', 'Friday', "Fiona's Portfolio", 'CN Docs', 'MVPBlocks', 'Travis Scott'];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 relative">
          <span className="text-gray-500 uppercase tracking-wider text-sm font-semibold mb-2 block">SELECTED WORKS</span>
          <h2 className="font-display font-bold italic text-neutral-900 leading-[0.9] relative z-10 -mb-6" style={{ fontSize: 'clamp(60px, 9vw, 120px)' }}>
            Works
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-10">
          {projects.map((project, idx) => (
            <a
              key={idx}
              href={`#${project.toLowerCase().replace(/\s+/g, '-')}`}
              aria-label={`View ${project} project`}
              className="block rounded-3xl aspect-[4/3] overflow-hidden relative cursor-pointer group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 to-neutral-400 w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105" />
              <div className="absolute bottom-4 left-4 bg-black/45 backdrop-blur-md text-white text-sm font-semibold px-3 py-1 rounded-lg">
                {project}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
