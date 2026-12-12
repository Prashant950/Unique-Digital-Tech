import { ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import SectionReveal from '../ui/SectionReveal';

const clientProjects = [
  {
    name: 'NOVORA',
    tagline: 'Retail & E-Commerce Platform',
    logo: '/clients/novora.png',
    url: 'https://novoraretail.in/',
    stageBg: 'bg-white',
    imgClass: 'max-h-20 sm:max-h-24 w-auto object-contain',
    accent: 'from-amber-400/30 via-sky-400/20 to-transparent',
    badge: 'Live Website',
  },
  {
    name: 'Real Estate Square',
    tagline: 'Property Discovery & Web Portal',
    logo: '/clients/real-estate-square.jpg',
    url: 'https://realestatesquare.vercel.app/',
    stageBg: 'bg-[#fcf6ee]',
    imgClass: 'h-full w-auto object-contain',
    accent: 'from-amber-500/30 via-yellow-400/20 to-transparent',
    badge: 'Live Website',
  },
  {
    name: 'AA Design & Construction',
    tagline: 'Architecture & Turnkey Build Showcase',
    logo: '/clients/aa-design-construction.jpg',
    url: 'https://aadesignconstruction.vercel.app/',
    stageBg: 'bg-[#2b1a14]',
    imgClass: 'w-full h-full object-contain',
    accent: 'from-amber-400/30 via-orange-400/20 to-transparent',
    badge: 'Live Website',
  },
  {
    name: 'Wolftrader100',
    tagline: 'Trading Education & Analytics Platform',
    logo: '/clients/wolftrader100.png',
    url: 'https://wolftrader100.com/',
    stageBg: 'bg-[#1a1f3d]',
    stageBgImage: '/clients/wolftrader100-bg.png',
    imgClass: 'h-full w-auto object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.55)]',
    accent: 'from-amber-400/50 via-orange-500/35 to-indigo-400/20',
    badge: 'Live Website',
  },
  {
    name: 'Haider Tourism LLC',
    tagline: 'Travel, Tours & Destination Portal',
    logo: '/clients/haider-tourism.png',
    url: 'https://www.haidertourism.com/en',
    stageBg: 'bg-white',
    imgClass: 'max-h-20 sm:max-h-24 w-auto object-contain',
    accent: 'from-rose-500/30 via-sky-500/25 to-emerald-500/25',
    badge: 'Live Website',
  },
  {
    name: 'AIV Atelier',
    tagline: 'Luxury Fashion & Bespoke Design Store',
    logo: '/clients/aiv-atelier.png',
    url: 'https://aivatelier.in/',
    stageBg: 'bg-white',
    imgClass: 'max-h-16 sm:max-h-20 w-auto object-contain',
    accent: 'from-slate-300/40 via-brand-400/25 to-transparent',
    badge: 'Live Website',
  },
  {
    name: 'Acharya Rekhaa',
    tagline: 'Spiritual Wellness & Brand Identity',
    logo: '/clients/acharya-rekhaa.jpg',
    url: null,
    stageBg: 'bg-[#5e0409]',
    imgClass: 'w-full h-full object-contain',
    accent: 'from-rose-500/30 via-amber-400/20 to-transparent',
    badge: 'Featured Work',
  },
];

function ClientLogoCard({ client }) {
  const inner = (
    <div className="group/card relative flex h-full w-[265px] sm:w-[305px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-ink-900/95 to-ink-950/95 p-3.5 sm:p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/60 hover:shadow-[0_14px_38px_rgba(14,165,233,0.28)]">
      {/* Subtle Top Hover Gradient Line */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${client.accent} opacity-40 transition-opacity duration-300 group-hover/card:opacity-100`}
      />

      {/* Curated Logo Stage matching each brand's native palette */}
      <div
        className={`relative flex h-28 sm:h-32 w-full items-center justify-center overflow-hidden rounded-xl ${client.stageBg} ${
          client.stageBgImage ? 'p-2 sm:p-2.5' : 'p-3'
        } shadow-inner ring-1 ring-white/10 transition-transform duration-300 group-hover/card:scale-[1.015]`}
      >
        {client.stageBgImage && (
          <img
            src={client.stageBgImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        <img
          src={client.logo}
          alt={`${client.name} — Client Project by Unique Digital Tech`}
          loading="lazy"
          decoding="async"
          className={`relative z-10 ${client.imgClass} transition-transform duration-500 group-hover/card:scale-105`}
        />

        {client.url && (
          <span className="pointer-events-none absolute right-2 top-2 z-20 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink-950/80 text-white opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover/card:opacity-100 border border-white/15">
            <ExternalLink className="h-3.5 w-3.5 text-brand-300" />
          </span>
        )}
      </div>

      {/* Card Footer Meta */}
      <div className="mt-3.5 flex items-center justify-between gap-2 px-0.5">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-white transition-colors group-hover/card:text-brand-300">
            {client.name}
          </h3>
          <p className="truncate text-[11px] font-medium text-slate-400">
            {client.tagline}
          </p>
        </div>

        {client.url ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand-500/35 bg-brand-500/10 px-2.5 py-1 text-[10px] font-bold text-brand-300 transition-all duration-300 group-hover/card:border-brand-400 group-hover/card:bg-brand-500/25 group-hover/card:text-white">
            <span>Visit</span>
            <ExternalLink className="h-2.5 w-2.5 transition-transform duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-2.5 w-2.5" />
            <span>Delivered Soon</span>
          </span>
        )}
      </div>
    </div>
  );

  if (client.url) {
    return (
      <a
        href={client.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${client.name} live project website`}
        className="block shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-2xl"
      >
        {inner}
      </a>
    );
  }

  return <div className="shrink-0">{inner}</div>;
}

export default function ClientLogos() {
  // Repeat within each half so -50% translation is seamless on any screen width (including ultrawide)
  const marqueeHalf = [...clientProjects, ...clientProjects];
  const marqueeTrack = [...marqueeHalf, ...marqueeHalf];

  return (
    <section
      id="our-work"
      className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-ink-950 via-[#07112b]/80 to-ink-950 py-14 sm:py-20"
    >
      {/* Ambient Radial Lighting */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-80 rounded-full bg-brand-blue/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1 text-xs font-semibold text-brand-300 mb-3 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-brand-400" />
              <span>OUR WORK &amp; CLIENT PARTNERSHIPS</span>
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Brands We’ve <span className="text-gradient">Engineered &amp; Grown</span>
            </h2>

            <p className="mt-3 text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Trusted by ambitious businesses — click on our live client deployments below to explore the digital platforms and brand experiences we’ve built.
            </p>
          </div>
        </SectionReveal>
      </div>

      {/* Infinite Smooth Scrolling Logo Marquee (Pauses on Hover) */}
      <div className="relative pause-marquee mt-2">
        {/* Left & Right Cinematic Edge Fade Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-ink-950 via-ink-950/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-ink-950 via-ink-950/80 to-transparent"
          aria-hidden="true"
        />

        <div className="flex overflow-hidden py-3">
          <div className="animate-clients-marquee flex gap-5 sm:gap-6 px-3">
            {marqueeTrack.map((client, idx) => (
              <ClientLogoCard key={`${client.name}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
