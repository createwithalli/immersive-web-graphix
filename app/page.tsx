'use client'

import { GlassCard } from '@/components/GlassCard'

const services = [
  {
    number: '01',
    title: 'Spatial Interfaces',
    description: 'Immersive UI systems that feel physical, layered, and alive — built for the next generation of web experiences.',
    accent: '#00e8c8',
  },
  {
    number: '02',
    title: 'WebGL Experiences',
    description: 'High-performance 3D worlds, product configurators, and interactive storytelling that run smoothly in the browser.',
    accent: '#a78bfa',
  },
  {
    number: '03',
    title: 'Immersive Branding',
    description: 'Memorable digital identities that use depth, light, and motion to make your brand unforgettable.',
    accent: '#fb923c',
  },
  {
    number: '04',
    title: 'Scroll Narratives',
    description: 'Cinematic scroll-driven stories that guide users through space instead of just down a page.',
    accent: '#38bdf8',
  },
  {
    number: '05',
    title: 'Grand Heist Meme Coin',
    description: 'The Grand Heist — a full immersive token world: 3D vault reveals, animated mint drops, and a community site built to go viral.',
    accent: '#f5c542',
  },
]

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-teal-500/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-[11px] font-semibold tracking-[0.2em] uppercase mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          Immersive Web Graphix Studios
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] mb-8">
          We Build<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-300 to-violet-400">
            Worlds
          </span>
          <br />
          You Can Feel
        </h1>

        <p className="max-w-xl text-lg md:text-xl text-white/55 leading-relaxed mb-12">
          Premium immersive web experiences. Spatial interfaces.<br />
          3D storytelling that makes people stop scrolling.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#work"
            className="px-9 py-4 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-400 text-black font-bold text-[15px] tracking-wide hover:scale-[1.03] transition-transform"
          >
            View Our Work
          </a>
          <a
            href="#contact"
            className="px-9 py-4 rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur font-semibold text-[15px] hover:bg-white/[0.08] transition-colors"
          >
            Start a Project
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="work" className="py-32 px-6">
        <div className="max-w-6xl mx-auto mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
            What We Create
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            We specialize in experiences that feel deeper than the screen.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 justify-items-center">
          {services.map((item) => (
            <GlassCard key={item.number} {...item} />
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl border border-white/12 bg-white/[0.03] backdrop-blur-2xl py-12 px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black tracking-tight">120+</div>
            <div className="text-sm text-white/45 mt-2">Immersive Projects</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black tracking-tight">38</div>
            <div className="text-sm text-white/45 mt-2">Brand Worlds</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black tracking-tight">9.4</div>
            <div className="text-sm text-white/45 mt-2">Avg. Client Score</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black tracking-tight">∞</div>
            <div className="text-sm text-white/45 mt-2">Depth of Experience</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-40 px-6 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-t from-violet-950/30 to-transparent pointer-events-none" />
        
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 relative">
          Ready to stand out?
        </h2>
        <p className="text-white/55 text-lg max-w-md mx-auto mb-12 relative">
          Let’s build something people can feel.
        </p>
        <a
          href="mailto:hello@immersivewebgraphix.com"
          className="relative inline-block px-10 py-4 rounded-2xl bg-white text-black font-bold tracking-wide hover:scale-[1.03] transition-transform"
        >
          hello@immersivewebgraphix.com
        </a>
      </section>

      <footer className="py-10 text-center text-sm text-white/30">
        © {new Date().getFullYear()} Immersive Web Graphix Studios LLC
      </footer>
    </main>
  )
}