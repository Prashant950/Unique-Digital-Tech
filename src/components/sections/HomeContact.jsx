import { Mail, Phone, ShieldCheck, Clock, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import SectionReveal from '../ui/SectionReveal';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import ContactForm from './ContactForm';
import { company } from '../../data/site';

export default function HomeContact() {
  return (
    <section
      id="quick-contact"
      className="section relative overflow-x-clip border-t border-white/5 bg-gradient-to-b from-ink-950 via-[#07112b]/80 to-ink-950 py-14 sm:py-22"
    >
      {/* Ambient Glowing Blobs (Contained safely so section never creates an inner scrollbar) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 right-10 h-96 w-96 rounded-full bg-brand-500/10 blur-[130px]" />
        <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-brand-blue/10 blur-[120px]" />
      </div>

      <div className="container-x relative z-10">
        <SectionReveal>
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-brand-300 mb-3 shadow-sm backdrop-blur uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-brand-400 shrink-0" />
              <span>Direct Consultation · Fast Response</span>
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Connect With Our <span className="text-gradient">Specialists</span>
            </h2>

            <p className="mt-3 text-slate-300 text-xs sm:text-base leading-relaxed">
              Have a digital marketing goal, website, mobile app, or custom software idea? Share your requirements below and get a tailored roadmap directly from our team.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
            {/* Left Side: Direct Channels & Highlights (5 Cols) */}
            <div className="lg:col-span-5 min-w-0 w-full space-y-5">
              <div className="rounded-3xl border border-brand-500/25 bg-gradient-to-b from-ink-900/90 to-ink-950/95 p-4 sm:p-7 shadow-2xl backdrop-blur-xl space-y-5">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-[11px] font-semibold text-brand-300">
                    <Clock className="h-3 w-3 text-brand-400 shrink-0" />
                    <span>&lt; 24 Hr Response</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <ShieldCheck className="h-3 w-3 text-emerald-400 shrink-0" />
                    <span>100% NDA Protected</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">Direct Contact Channels</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Prefer a quick call, email, or WhatsApp chat? Reach out directly without any middlemen.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Email */}
                  <a
                    href={`mailto:${company.email}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4 transition-all duration-200 hover:border-brand-500/40 hover:bg-brand-500/10 min-w-0"
                  >
                    <span className="grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400 border border-brand-500/25 group-hover:scale-105 transition">
                      <Mail className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Email Inquiry
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-white break-all sm:truncate group-hover:text-brand-300 transition">
                        {company.email}
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-brand-400 shrink-0" />
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${company.phone.replace(/\s+/g, '')}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4 transition-all duration-200 hover:border-emerald-500/40 hover:bg-emerald-500/10 min-w-0"
                  >
                    <span className="grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 group-hover:scale-105 transition">
                      <Phone className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Direct Call
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-emerald-300 transition">
                        {company.phone}
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${company.whatsapp}?text=Hi%20Unique%20Digital%20Tech%2C%20I%20am%20interested%20in%20discussing%20a%20project.`}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5 sm:p-4 transition-all duration-200 hover:border-[#25D366]/60 hover:bg-emerald-500/15 min-w-0"
                  >
                    <span className="grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl bg-[#075E54]/80 border border-[#25D366]/40 group-hover:scale-105 transition">
                      <WhatsAppIcon variant="real" className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        WhatsApp Instant Chat
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-white truncate">
                        Chat With Solutions Team
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-emerald-400 shrink-0" />
                  </a>
                </div>

                {/* Guarantees Checklist */}
                <div className="border-t border-white/10 pt-4 space-y-2 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Free initial architecture &amp; growth strategy call</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Clear milestone breakdown &amp; transparent pricing</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>100% confidentiality &amp; source code IP ownership</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Validated Interactive Form (7 Cols) */}
            <div className="lg:col-span-7 min-w-0 w-full">
              <ContactForm
                compact={true}
                title="Request a Free Project Consultation"
                subtitle="Tell us what you want to build or grow — all required fields are validated before sending."
              />
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
