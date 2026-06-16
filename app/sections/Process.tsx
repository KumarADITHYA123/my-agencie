import SectionLabel from "../components/SectionLabel";

const processSteps = [
  {
    num: "01",
    title: "Discovery & Research",
    bgClass: "bg-gradient-to-br from-teal-900 to-teal-950",
  },
  {
    num: "02",
    title: "UI/UX Design",
    bgClass: "bg-gradient-to-br from-fuchsia-900 to-purple-950",
  },
  {
    num: "03",
    title: "Development",
    bgClass: "bg-gradient-to-br from-teal-800 to-emerald-950",
  },
  {
    num: "04",
    title: "Deployment",
    bgClass: "bg-gradient-to-br from-blue-900 to-slate-950",
  },
  {
    num: "05",
    title: "Maintenance",
    bgClass: "bg-gradient-to-br from-green-900 to-emerald-950",
  },
];

export default function Process() {
  return (
    <section
      className="bg-neutral-900 relative pt-24 pb-32 overflow-hidden"
      aria-labelledby="process-heading"
    >
      {/* Top transition gradient from white */}
      <div
        className="absolute top-0 left-0 w-full h-[120px] bg-gradient-to-b from-white via-neutral-900/50 to-neutral-900 pointer-events-none"
        aria-hidden="true"
      />

      {/* Ambient orange glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/20 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16">
          <SectionLabel>HOW WE WORK</SectionLabel>
          <h2
            id="process-heading"
            className="text-white mt-4 text-5xl md:text-6xl"
          >
            <span className="font-sans font-bold">Our</span>{" "}
            <span className="font-serif italic text-orange-400">Process</span>
          </h2>
        </div>
      </div>

      <div className="w-full relative z-10 pl-4 md:pl-8 lg:pl-16 xl:pl-[calc((100vw-1280px)/2+2rem)]">
        <ol
          className="flex flex-row gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pr-8 no-scrollbar"
          aria-label="Our process steps"
          tabIndex={0}
        >
          {processSteps.map((step, index) => (
            <li
              key={index}
              className={`snap-start shrink-0 min-w-[320px] md:min-w-[380px] aspect-[4/5] rounded-3xl relative overflow-hidden ${step.bgClass} group`}
            >
              {/* Dark Gradient Overlay for text contrast */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-10"
                aria-hidden="true"
              />

              <div className="relative z-20 h-full p-8 flex flex-col justify-between">
                <span className="font-display font-light text-6xl text-white/25 group-hover:text-white/40 transition-colors duration-300">
                  {step.num}
                </span>
                <h3 className="font-sans font-semibold text-2xl text-white">
                  {step.title}
                </h3>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />
    </section>
  );
}
