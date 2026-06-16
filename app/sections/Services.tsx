import { Globe, Smartphone, ShoppingBag, Server, Bot, Zap } from "lucide-react";
import SectionLabel from "../components/SectionLabel";
import AnimatedSection from "../components/AnimatedSection";

const services = [
  {
    icon: <Globe className="w-7 h-7 text-white" aria-hidden="true" />,
    title: "Web Development",
    description: "React & Next.js, Responsive Design, Performance Optimized",
    tags: ["React", "Next.js", "Responsive"],
  },
  {
    icon: <Smartphone className="w-7 h-7 text-white" aria-hidden="true" />,
    title: "Mobile Apps",
    description: "iOS & Android, Cross-Platform, App Store Ready",
    tags: ["iOS", "Android", "Cross-Platform"],
  },
  {
    icon: <ShoppingBag className="w-7 h-7 text-white" aria-hidden="true" />,
    title: "E-Commerce",
    description: "Shopify, Payment Gateway, Inventory Management",
    tags: ["Shopify", "Payments", "Inventory"],
  },
  {
    icon: <Server className="w-7 h-7 text-white" aria-hidden="true" />,
    title: "Backend & APIs",
    description: "Node.js & Python, Cloud Deployment, Database Design",
    tags: ["Node.js", "Python", "Cloud"],
  },
  {
    icon: <Bot className="w-7 h-7 text-white" aria-hidden="true" />,
    title: "Custom AI Chatbots",
    description: "AI Agents, Chatbots, RAG",
    tags: ["AI", "Chatbots", "RAG"],
  },
  {
    icon: <Zap className="w-7 h-7 text-white" aria-hidden="true" />,
    title: "Automations",
    description: "n8n, Zapier, Custom Workflows",
    tags: ["n8n", "Zapier", "Workflows"],
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white" aria-labelledby="services-heading">
      <div className="container mx-auto px-4 max-w-[960px]">
        <div className="text-center mb-16">
          <SectionLabel>OUR SERVICES</SectionLabel>
          <h2
            id="services-heading"
            className="font-sans font-bold text-neutral-900 mt-4"
            style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.1 }}
          >
            Everything you need to launch & scale.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <AnimatedSection
              key={index}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <article className="bg-white border border-gray-200 rounded-3xl p-7 flex flex-col gap-4 h-full hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-out group">
                <div className="w-14 h-14 bg-neutral-900 rounded-[14px] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-sans font-semibold text-xl text-neutral-900">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-[1.65]">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto pt-4">
                  {service.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="bg-neutral-100 border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
