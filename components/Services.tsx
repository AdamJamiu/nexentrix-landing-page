"use client";

import { useState } from "react";

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  badge: string;
  icon: React.ReactNode;
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const services: Service[] = [
    {
      id: "ai",
      title: "AI & Machine Learning",
      subtitle: "Intelligent Automation & Custom LLMs",
      description:
        "Leverage custom AI models, predictive analytics, and automated workflows to accelerate productivity and discover actionable insights.",
      features: [
        "Custom LLM fine-tuning & RAG architectures",
        "Predictive analytics & forecasting",
        "Computer vision & document processing",
        "NLP & conversational agent integration",
      ],
      badge: "Popular",
      icon: (
        <svg
          className="w-6 h-6 text-cyan-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      id: "cloud",
      title: "Cloud & DevOps Solutions",
      subtitle: "Multi-Cloud & Kubernetes Architecture",
      description:
        "Modernize your server infrastructure with robust multi-cloud platforms, automated CI/CD deployment pipelines, and zero-downtime scaling.",
      features: [
        "AWS, GCP, & Azure cloud engineering",
        "Kubernetes & container orchestration",
        "Terraform & Infrastructure-as-Code",
        "Continuous integration & deployment (CI/CD)",
      ],
      badge: "Enterprise",
      icon: (
        <svg
          className="w-6 h-6 text-blue-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z"
          />
        </svg>
      ),
    },
    {
      id: "dev",
      title: "Custom Software Engineering",
      subtitle: "Scalable Web & Mobile Platforms",
      description:
        "Engineered with modern frameworks for exceptional speed, reliability, and security. We build enterprise applications tuned for growth.",
      features: [
        "React, Next.js, & TypeScript web apps",
        "Cross-platform iOS & Android mobile solutions",
        "High-performance REST & GraphQL APIs",
        "Microservices & event-driven design",
      ],
      badge: "Core Service",
      icon: (
        <svg
          className="w-6 h-6 text-indigo-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
    },
    {
      id: "security",
      title: "Cybersecurity & Zero-Trust",
      subtitle: "Proactive Defense & Compliance",
      description:
        "Safeguard enterprise assets with comprehensive zero-trust architectures, end-to-end encryption, and continuous threat monitoring.",
      features: [
        "Zero-trust architecture implementation",
        "SOC2, ISO 27001, & GDPR compliance",
        "Penetration testing & vulnerability audits",
        "Real-time threat detection & response",
      ],
      badge: "Critical",
      icon: (
        <svg
          className="w-6 h-6 text-rose-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      id: "data",
      title: "Enterprise Data Analytics",
      subtitle: "Big Data Pipelines & BI Dashboards",
      description:
        "Transform raw datasets into real-time business intelligence with high-throughput ETL pipelines, data warehouses, and interactive reporting.",
      features: [
        "Real-time streaming (Kafka, Snowflake, Redshift)",
        "Automated data pipeline engineering",
        "Custom Business Intelligence dashboards",
        "Data governance & quality management",
      ],
      badge: "High Growth",
      icon: (
        <svg
          className="w-6 h-6 text-emerald-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      id: "consulting",
      title: "Digital Transformation Consulting",
      subtitle: "Strategic Technology Advisory",
      description:
        "Partner with seasoned enterprise CTOs and architects to audit existing infrastructure, modernize legacy codebases, and map out growth roadmaps.",
      features: [
        "Legacy system modernization roadmaps",
        "Tech stack evaluation & architecture audits",
        "Agile team structure & dev process design",
        "Cost optimization for cloud services",
      ],
      badge: "Strategic",
      icon: (
        <svg
          className="w-6 h-6 text-amber-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
  ];

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.id === activeCategory);

  return (
    <section id="services" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-mono font-semibold">
            Our Services
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            End-to-End Solutions for Modern Enterprises
          </p>
          <p className="text-base sm:text-lg text-slate-300">
            From initial concept to multi-region cloud deployment, we deliver powerful, scalable, and secure technology solutions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeCategory === "all"
                ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            All Services ({services.length})
          </button>
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveCategory(service.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeCategory === service.id
                  ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/20"
                  : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {service.title.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="relative flex flex-col justify-between rounded-3xl bg-slate-900/80 border border-slate-800/90 p-7 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/20 transition-all duration-300 group"
            >
              <div>
                {/* Header inside card */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-slate-800/90 transition-transform">
                    {service.icon}
                  </div>
                  <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-slate-800 text-cyan-300 border border-slate-700">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-cyan-400 font-mono mb-4">
                  {service.subtitle}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <svg
                        className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="mt-8 pt-4 border-t border-slate-800/60">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-1 transition-all"
                >
                  <span>Inquire About {service.title.split(" ")[0]}</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
