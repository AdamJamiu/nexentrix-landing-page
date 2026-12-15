"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Glow & Mesh Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Grid Pattern Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-medium text-cyan-300 shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Next-Gen Enterprise AI & Cloud Platforms</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Empowering the Future of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                Digital & AI Tech
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Nexentrix delivers high-throughput software architectures, custom AI models,
              and enterprise cloud engineering designed to scale your business seamlessly.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Start Your Project</span>
                <svg
                  className="w-5 h-5"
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

              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all"
              >
                Explore Services
              </a>
            </div>

            {/* Key Metrics Pill Badges */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  99.99%
                </p>
                <p className="text-xs text-slate-400 mt-1">Uptime SLA</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
                  &lt; 35ms
                </p>
                <p className="text-xs text-slate-400 mt-1">Average Latency</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  250+
                </p>
                <p className="text-xs text-slate-400 mt-1">Global Deployments</p>
              </div>
            </div>
          </div>

          {/* Right Visual / Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur-md">
              {/* Terminal / Code Card Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">nexentrix-cloud-engine.ts</span>
              </div>

              {/* Code Snippet & Live Status */}
              <div className="py-4 space-y-3 font-mono text-xs">
                <div className="text-slate-400">
                  <span className="text-cyan-400">import</span> &#123; NexentrixAI, CloudCluster &#125; <span className="text-cyan-400">from</span> <span className="text-emerald-400">&quot;@nexentrix/core&quot;</span>;
                </div>
                <div className="text-slate-300">
                  <span className="text-purple-400">const</span> engine = <span className="text-cyan-400">new</span> NexentrixAI(&#123;
                </div>
                <div className="pl-4 text-slate-400">
                  region: <span className="text-emerald-400">&quot;us-west-auto&quot;</span>,
                </div>
                <div className="pl-4 text-slate-400">
                  autoScale: <span className="text-amber-400">true</span>,
                </div>
                <div className="pl-4 text-slate-400">
                  encryption: <span className="text-emerald-400">&quot;AES-256-GCM&quot;</span>,
                </div>
                <div className="text-slate-300">&#125;);</div>
                <div className="text-cyan-400 pt-1">
                  &gt; engine.deployPipeline();
                </div>
                <div className="text-emerald-400 flex items-center gap-2 pt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Status: Pipeline Active &amp; Optimized (0.002s)
                </div>
              </div>

              {/* Mini Cards inside Visual */}
              <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <p className="text-[11px] text-slate-400">AI Inference</p>
                  <p className="text-sm font-semibold text-cyan-300 font-mono mt-0.5">
                    12,850 ops/sec
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <p className="text-[11px] text-slate-400">Security Shield</p>
                  <p className="text-sm font-semibold text-emerald-400 font-mono mt-0.5">
                    Active (Zero-Trust)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
