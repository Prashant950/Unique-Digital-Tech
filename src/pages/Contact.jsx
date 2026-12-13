import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Calendar,
  ExternalLink,
  ChevronDown,
  Building2,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import SEO from '../components/ui/SEO';
import ContactForm, { serviceOptions } from '../components/sections/ContactForm';
import { company } from '../data/site';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [activeFaq, setActiveFaq] = useState(0);

  const srvParam = searchParams.get('service');
  const notesParam = searchParams.get('notes');

  const initialService = useMemo(() => {
    if (!srvParam) return '';
    return (
      serviceOptions.find(
        (s) =>
          s.toLowerCase().includes(srvParam.toLowerCase()) ||
          srvParam.toLowerCase().includes(s.toLowerCase())
      ) || serviceOptions[0]
    );
  }, [srvParam]);

  const contactFaqs = [
    {
      q: 'How fast can I expect an engineering response?',
      a: 'Our solutions architects review form submissions within 4 to 6 business hours (Mon-Sat, 9:30 AM to 7:30 PM IST). You will receive a direct technical response and preliminary scope assessment.',
    },
    {
      q: 'Is the initial architecture consultation really free?',
      a: 'Yes, 100% free with zero obligation. We evaluate your requirements, review your current codebase or wireframes, and provide a preliminary architecture recommendation and milestone estimate without charging any consultation fee.',
    },
    {
      q: 'Will you sign a Non-Disclosure Agreement (NDA) before our call?',
      a: 'Yes. We respect your intellectual property and trade secrets. You can request our standard bilateral mutual NDA or provide your team’s custom NDA, and our directors will execute it prior to your technical discovery call.',
    },
    /*
    {
      q: 'Can we visit your engineering hub in Noida / Delhi NCR in person?',
      a: 'Absolutely. We welcome founders and enterprise teams at our development hub in Sector 62, Noida (Delhi NCR). Please schedule a prior appointment via phone or email so our lead solutions architect can be available to host you.',
    },
    */
  ];

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://uniquedigitaltech.com/contact#webpage',
    url: 'https://uniquedigitaltech.com/contact',
    name: 'Contact Our Engineering Team | Unique Digital Tech',
    description:
      'Directly connect with senior full-stack engineers and solutions architects at Unique Digital Tech. Request technical consultation, NDA-backed scoping, or emergency SLA support.',
    mainEntity: {
      '@type': 'ProfessionalService',
      name: 'Unique Digital Tech',
      telephone: '+91-75035-09216',
      email: 'info@uniquedigitaltech.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sector 62, Electronic City',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201309',
        addressCountry: 'IN',
      },
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://uniquedigitaltech.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Contact Us',
          item: 'https://uniquedigitaltech.com/contact',
        },
      ],
    },
  };

  return (
    <>
      <SEO
        title="Contact Our Engineering Team | Start Your Project"
        description="Directly connect with senior full-stack engineers and solutions architects at Unique Digital Tech. Request technical consultation, NDA-backed scoping, or emergency SLA support."
        keywords="contact Unique Digital Tech, hire software engineers, software consultation Noida, web development quote Delhi NCR, enterprise scoping"
        schema={contactSchema}
      />

      <PageHero
        badge="TALK DIRECTLY WITH SOLUTIONS ARCHITECTS"
        title="Let’s engineer your next competitive advantage."
        text="Have a product to build, legacy code to modernize or a high-concurrency architecture to scale? Talk directly with our solutions engineers."
      >
        <div className="flex flex-wrap items-center justify-center gap-3.5 text-xs sm:text-sm text-slate-300">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur transition-all duration-300 hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-white hover:scale-105">
            <Clock className="h-3.5 w-3.5 text-brand-400" />
            Average Response: &lt; 24 Hours
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-white hover:scale-105">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            100% NDA Protection
          </span>
          {/* Physical Location Hub Pill - Commented out for now
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white hover:scale-105">
            <Building2 className="h-3.5 w-3.5 text-cyan-400" />
            Noida / New Delhi Tech Hub
          </span>
          */}
        </div>
      </PageHero>

      {/* Main Contact Grid & Form */}
      <section className="section py-10 sm:py-16 overflow-x-clip">
        <div className="container-x grid gap-8 lg:gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Details & Info (5 Cols) */}
          <div className="space-y-6 lg:col-span-5 min-w-0 w-full">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
                Direct Communication
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 leading-tight">
                Let’s talk about your next project.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Whether you need a dedicated engineering squad, a custom software build, or modern architecture guidance, our leads are ready to collaborate.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Email Card */}
              <a
                href={`mailto:${company.email}`}
                className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-ink-900/80 p-5 backdrop-blur transition-all duration-300 hover:border-brand-500/50 hover:bg-ink-900 hover:shadow-glow"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 group-hover:scale-105 transition-transform">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Us Directly</p>
                  <p className="text-base font-bold text-white group-hover:text-brand-300 transition-colors mt-0.5 break-all">
                    {company.email}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Send spec sheets, RFPs, or questions</p>
                </div>
              </a>

              {/* Phone Card */}
              <a
                href={`tel:${company.phone.replace(/\s/g, '')}`}
                className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-ink-900/80 p-5 backdrop-blur transition-all duration-300 hover:border-sky-500/50 hover:bg-ink-900 hover:shadow-glow"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 group-hover:scale-105 transition-transform">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Direct Voice Line</p>
                  <p className="text-base font-bold text-white group-hover:text-sky-300 transition-colors font-mono mt-0.5">
                    {company.phone}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Monday – Saturday, 9:30 AM – 7:30 PM IST</p>
                </div>
              </a>

              {/* WhatsApp Instant Scoping Card */}
              {/* <a
                href={`https://wa.me/${company.whatsapp}?text=Hi%20Unique%20Digital%20Tech%2C%20I%20am%20interested%20in%20discussing%20a%20project.`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-ink-900/80 p-5 backdrop-blur transition-all duration-300 hover:border-[#25D366]/50 hover:bg-ink-900 hover:shadow-glow"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 group-hover:scale-105 transition-transform">
                  <WhatsAppIcon className="h-5 w-5 fill-[#25D366]" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">WhatsApp Business</p>
                  <p className="text-base font-bold text-white group-hover:text-[#25D366] transition-colors mt-0.5">
                    Chat with Lead Architect →
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Instant project scoping &amp; quick discovery</p>
                </div>
              </a> */}

              {/* Physical Location Card - Commented out for now
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-ink-900/80 p-5 backdrop-blur">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Engineering Headquarters</p>
                  <p className="text-base font-bold text-white mt-0.5">Sector 62, Electronic City, Noida</p>
                  <p className="text-xs text-slate-400 mt-1">Delhi NCR, Uttar Pradesh 201309, India</p>
                </div>
              </div>
              */}
            </div>

            {/* Confidentiality & Assurance Box */}
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-5">
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-emerald-300">100% Confidentiality Assured</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    We respect your intellectual property. We are happy to execute a bilateral Non-Disclosure Agreement (NDA) before reviewing your codebase or ideas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean, Real-world Contact Form (7 Cols) */}
          <div className="lg:col-span-7 min-w-0 w-full">
            <ContactForm
              initialService={initialService}
              initialMessage={notesParam || ''}
            />
          </div>
        </div>
      </section>

      {/* Interactive Google Map & Office Location Section - Commented out for now
      <section className="section bg-ink-900/50 border-y border-white/5 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            title="Visit our Engineering Hub in Noida / New Delhi"
            text="Located in the heart of Delhi NCR’s IT corridor. Meet our engineering leads in person for whiteboarding and architecture planning sessions."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 overflow-hidden rounded-3xl border border-white/10 bg-ink-950 shadow-2xl relative">
              <iframe
                src="https://maps.google.com/maps?q=Sector%2062%2C%20Noida%2C%20Uttar%20Pradesh%20201309%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Unique Digital Tech Office Location - Sector 62, Noida, NCR, India"
                className="w-full h-[320px] sm:h-[400px] grayscale contrast-125 opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              />
              <div className="absolute top-4 left-4 rounded-xl border border-white/10 bg-ink-950/90 px-3 py-1.5 backdrop-blur shadow-lg text-xs font-semibold text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Unique Digital Tech Headquarters</span>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="card p-5 border-white/10">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-brand-400" />
                  <span>Physical Address</span>
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Unique Digital Tech<br />
                  Sector 62, Electronic City Tech Hub<br />
                  Noida, Delhi NCR, Uttar Pradesh 201309<br />
                  India
                </p>
                <a
                  href="https://maps.google.com/?q=Sector+62+Noida+Uttar+Pradesh+India"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-400 hover:text-brand-300 mt-3"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="card p-5 border-white/10">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span>Operational Hours</span>
                </h4>
                <ul className="text-xs text-slate-300 mt-2 space-y-1.5">
                  <li className="flex justify-between">
                    <span className="text-slate-400">Monday – Friday:</span>
                    <span className="font-semibold text-white">9:30 AM – 7:30 PM IST</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-400">Saturday:</span>
                    <span className="font-semibold text-white">10:00 AM – 5:00 PM IST</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-slate-400">Sunday:</span>
                    <span className="text-brand-300 font-medium">Emergency DevOps SLA Only</span>
                  </li>
                </ul>
              </div>

              <div className="card p-5 border-brand-500/30 bg-brand-500/5">
                <h4 className="text-xs font-bold text-brand-300 uppercase tracking-wide">
                  Schedule an In-Person Session
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Want to whiteboard your database schema, system architecture, or roadmap with us in Noida?
                </p>
                <a
                  href={`mailto:${company.email}?subject=In-Person Architecture Meeting Request`}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-blue px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-500/25 transition hover:brightness-110"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Request Office Meeting</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* 3-Step Discovery Roadmap */}
      <section className="section py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            title="What happens after you reach out?"
            text="A clear, respectful, and transparent engineering engagement workflow from your initial message to kick-off."
          />

          <div className="grid gap-6 sm:grid-cols-3 mt-8">
            {[
              {
                step: '01',
                title: 'Technical Review in < 4 Hours',
                desc: 'Our solutions architect examines your specs, checks API viability, and prepares clarifying questions.',
              },
              {
                step: '02',
                title: '30-Minute Architecture Call',
                desc: 'We hop on Google Meet or phone to align on functional requirements, tech stack tradeoffs, and milestones.',
              },
              {
                step: '03',
                title: 'Written Scope Blueprint & Proposal',
                desc: 'You receive a detailed technical roadmap with locked milestone pricing, deliverables, and estimated sprint delivery dates.',
              },
            ].map((s, idx) => (
              <div key={idx} className="card p-6 border-white/10 relative">
                <span className="text-3xl font-extrabold text-brand-400 font-mono">{s.step}</span>
                <h4 className="text-base font-bold text-white mt-2">{s.title}</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact FAQ Accordion */}
      <section className="section bg-ink-900/40 border-t border-white/5 py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold sm:text-3xl text-white">
              Contact &amp; Engagement FAQs
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Common questions answered before initiating contact with our engineering team.
            </p>
          </div>

          <div className="space-y-3">
            {contactFaqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-ink-900/80 transition-all duration-200 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between p-4.5 sm:p-5 text-left text-xs sm:text-sm font-semibold text-white hover:text-brand-300 transition"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-brand-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-slate-300 border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
