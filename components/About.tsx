"use client";

export default function About() {
  const values = [
    {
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
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      title: "Pioneering Innovation",
      description:
        "We harness cutting-edge machine learning and cloud architectures to solve complex enterprise problems with elegance and efficiency.",
    },
    {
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
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      title: "Bank-Grade Security",
      description:
        "Every system built by Nexentrix follows strict zero-trust security compliance, end-to-end encryption, and multi-layered defense protocols.",
    },
    {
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
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: "High Performance",
      description:
        "Built for speed and resilience. Our platforms guarantee low latency, zero-downtime deployments, and elastic cloud scaling.",
    },
    {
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
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      title: "Client-Centric Team",
      description:
        "We act as an extension of your product engineering team, providing tailored strategic guidance and around-the-clock technical support.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-mono font-semibold">
            About Nexentrix
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Building Next-Generation Digital Products &amp; AI Infrastructure
          </p>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Founded by veteran software architects and AI researchers, Nexentrix empowers forward-thinking companies to scale, modernize, and lead their industries through technology.
          </p>
        </div>

        {/* Mission & Story Box */}
        <div className="mt-16 bg-slate-950/80 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Our Mission: Unlocking Human Potential with AI &amp; Software
              </h3>
              <p className="text-slate-300 leading-relaxed">
                At Nexentrix, we believe that software should be intuitive, highly resilient, and intelligently automated. Whether migrating complex legacy enterprise systems to cloud-native platforms or building custom LLMs, we bring precision engineering and creative execution to every client partnership.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-md bg-cyan-500/20 text-cyan-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-slate-200">
                    End-to-end full life-cycle software development &amp; AI deployment.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-md bg-cyan-500/20 text-cyan-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-slate-200">
                    Strict adherence to SOC2, GDPR, HIPAA, and ISO security standards.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-md bg-cyan-500/20 text-cyan-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-slate-200">
                    Proven track record across Fintech, Healthcare, SaaS, and E-commerce.
                  </span>
                </div>
              </div>
            </div>

            {/* Core Values Grid */}
            <div id="why-us" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/80 hover:border-cyan-500/40 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-base font-semibold text-white mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
