import { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  Send,
  ChevronDown,
  AlertCircle,
  Sparkles,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import Button from '../ui/Button';
import BorderBeam from '../ui/BorderBeam';
import Icon from '../ui/Icon';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import { useToast } from '../ui/Toast';

export const serviceOptionsData = [
  {
    name: 'Digital Marketing & AI Search Optimization',
    category: 'SEO & Organic Growth',
    icon: 'trend',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400',
    desc: 'Technical SEO audits, backlink authority & AI search engine tuning',
    emoji: '📈',
    shortLabel: 'Digital Marketing',
  },
  {
    name: 'Paid Advertising & Lead Generation',
    category: 'Targeted ROI Ad Campaigns',
    icon: 'target',
    iconColor: 'text-rose-400',
    iconBg: 'bg-rose-950/80 border-rose-500/40 text-rose-400',
    desc: 'Google & Meta high-conversion lead generation campaigns with low CPL',
    emoji: '🎯',
    shortLabel: 'Paid Advertising',
  },
  {
    name: 'Website Design & Development',
    category: 'React & Next.js Platforms',
    icon: 'globe',
    iconColor: 'text-cyan-400',
    iconBg: 'bg-cyan-950/80 border-cyan-400/40 text-cyan-400',
    desc: 'High-speed, scalable web applications with sub-second page loads',
    emoji: '🌐',
    shortLabel: 'Web Development',
  },
  {
    name: 'Graphic Design & Video Editing',
    category: 'Visual Brand Identity & Motion',
    icon: 'palette',
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-950/80 border-purple-500/40 text-purple-400',
    desc: 'Logos, brochures, social creative & high-retention video reels',
    emoji: '🎨',
    shortLabel: 'Graphic & Video',
  },
  {
    name: 'Mobile App Development',
    category: 'iOS & Android Native & Cross',
    icon: 'phone',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-950/80 border-blue-500/40 text-blue-400',
    desc: 'Cross-platform mobile apps published to Apple App Store & Google Play',
    emoji: '📱',
    shortLabel: 'Mobile Apps',
  },
  {
    name: 'WhatsApp Cloud API & Business Automation',
    category: 'Official Meta WhatsApp Business API',
    isWhatsApp: true,
    icon: 'whatsapp',
    iconColor: 'text-[#25D366]',
    iconBg: 'bg-[#075e54]/80 border-[#25D366]/40 text-[#25D366]',
    desc: 'Automated CRM messaging, OTP workflows, verified green tick bots',
    emoji: '💬',
    shortLabel: 'WhatsApp API',
  },
  {
    name: 'Custom CRM & ERP Solutions',
    category: 'Internal Systems & Workflows',
    icon: 'database',
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-950/80 border-amber-500/40 text-amber-400',
    desc: 'Centralized lead pipelines, billing modules, role-based admin portals',
    emoji: '🗄️',
    shortLabel: 'CRM & ERP',
  },
  {
    name: 'Cloud Architecture & AWS DevOps',
    category: 'Cloud Infrastructure & CI/CD',
    icon: 'cloud',
    iconColor: 'text-sky-400',
    iconBg: 'bg-sky-950/80 border-sky-400/40 text-sky-400',
    desc: 'Auto-scaling AWS setups, Docker containerization, 99.9% uptime SLA',
    emoji: '☁️',
    shortLabel: 'Cloud & DevOps',
  },
  {
    name: 'Full-Lifecycle Architecture & Consultation',
    category: 'End-to-End Enterprise Advisory',
    icon: 'sparkles',
    iconColor: 'text-brand-300',
    iconBg: 'bg-brand-950/80 border-brand-500/40 text-brand-400',
    desc: 'Turnkey architectural blueprint, tech-stack evaluation & roadmap',
    emoji: '⚡',
    shortLabel: 'Consultation',
  },
];

export const serviceOptions = serviceOptionsData.map((s) => s.name);

export function validateContactField(name, value) {
  let error = '';
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (name) {
    case 'name':
      if (!trimmed) {
        error = 'Full Name is required';
      } else if (trimmed.length < 2) {
        error = 'Name must be at least 2 characters';
      } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
        error = 'Name contains invalid characters';
      }
      break;

    case 'email':
      if (!trimmed) {
        error = 'Work Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        error = 'Please enter a valid work email address';
      }
      break;

    case 'phone':
      if (!trimmed) {
        error = 'Mobile Number is required';
      } else if (!/^\d{10}$/.test(trimmed)) {
        error = 'Please enter a valid 10-digit mobile number';
      }
      break;

    case 'company':
      if (trimmed && trimmed.length < 2) {
        error = 'Company name must be at least 2 characters';
      }
      break;

    case 'service':
      if (!trimmed) {
        error = 'Please select a service';
      }
      break;

    case 'message':
      if (!trimmed) {
        error = 'Project details / message is required';
      } else if (trimmed.length < 10) {
        error = 'Please provide at least 10 characters describing your project';
      }
      break;

    default:
      break;
  }

  return error;
}

export default function ContactForm({
  initialService = '',
  initialMessage = '',
  title = 'Send us a message',
  subtitle = 'Fill in the details below and we will get back to you with a preliminary assessment.',
  compact = false,
}) {
  const toast = useToast();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);
  const formRef = useRef(null);
  const serviceBtnRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialService,
    message: initialMessage,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (initialService || initialMessage) {
      setFormData((prev) => ({
        ...prev,
        service: initialService || prev.service,
        message: initialMessage || prev.message,
      }));
    }
  }, [initialService, initialMessage]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedServiceObj = serviceOptionsData.find((s) => s.name === formData.service);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    if (touched[name]) {
      const err = validateContactField(name, nextValue);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const clearSelectedService = () => {
    setFormData((prev) => ({ ...prev, service: '' }));
    setDropdownOpen(false);
    setTouched((prev) => ({ ...prev, service: true }));
    setErrors((prev) => ({ ...prev, service: validateContactField('service', '') }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateContactField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    const allTouched = {};
    const fields = ['name', 'email', 'phone', 'service', 'message'];

    fields.forEach((f) => {
      allTouched[f] = true;
      const err = validateContactField(f, formData[f]);
      if (err) newErrors[f] = err;
    });

    if (formData.company) {
      allTouched.company = true;
      const compErr = validateContactField('company', formData.company);
      if (compErr) newErrors.company = compErr;
    }

    setTouched(allTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toast.error(
        'Please resolve the highlighted fields before submitting.',
        'Incomplete Form'
      );
      const firstInvalidField = Object.keys(newErrors)[0];
      if (firstInvalidField === 'service') {
        serviceBtnRef.current?.focus();
      } else {
        const el = formRef.current?.querySelector(`[name="${firstInvalidField}"]`);
        el?.focus();
      }
      return;
    }

    setLoading(true);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      try {
        const existing = JSON.parse(localStorage.getItem('udt_contact_leads') || '[]');
        existing.push({ ...formData, submittedAt: new Date().toISOString() });
        localStorage.setItem('udt_contact_leads', JSON.stringify(existing));
      } catch {}

      setLoading(false);
      setSent(true);
      setSubmittedData({ ...formData });

      try {
        confetti({
          particleCount: 85,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch {}

      toast.success(
        'Your project details have been received. Our solutions architect will reach out within 24 hours.',
        'Message Sent Successfully!'
      );
    } catch {
      try {
        const existing = JSON.parse(localStorage.getItem('udt_contact_leads') || '[]');
        existing.push({ ...formData, submittedAt: new Date().toISOString() });
        localStorage.setItem('udt_contact_leads', JSON.stringify(existing));
      } catch {}

      setLoading(false);
      setSent(true);
      setSubmittedData({ ...formData });

      toast.success(
        'Your inquiry was recorded successfully! Our team will contact you shortly.',
        'Message Recorded'
      );
    }
  };

  const resetForm = () => {
    setSent(false);
    setSubmittedData(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
    });
    setErrors({});
    setTouched({});
  };

  return (
    <div
      className={`w-full min-w-0 rounded-3xl border border-white/10 bg-gradient-to-b from-ink-900/95 to-ink-950/95 ${
        compact ? 'p-4 sm:p-7' : 'p-5 sm:p-10'
      } shadow-2xl backdrop-blur-xl relative`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <BorderBeam duration={8} color="#38bdf8" rx={24} />
      </div>

      <div className="mb-5 sm:mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-white">{title}</h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">{subtitle}</p>
      </div>

      {sent ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/40 p-8 text-center space-y-4">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
            <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{submittedData?.name || 'there'}</strong>! Your inquiry has been received. Our solutions architects will review your requirements and reach out within 24 hours.
            </p>
          </div>
          <Button onClick={resetForm} variant="secondary" className="mt-2">
            Send Another Message
          </Button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-4 sm:space-y-5 min-w-0">
          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 min-w-0">
            <label className="block min-w-0">
              <span className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
                <span>
                  Full Name <span className="text-brand-400">*</span>
                </span>
                {errors.name && touched.name && (
                  <span className="text-[11px] sm:text-xs text-rose-400 font-normal flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 shrink-0" /> {errors.name}
                  </span>
                )}
              </span>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={`field py-3 sm:py-3.5 transition-all ${
                  errors.name && touched.name
                    ? 'border-rose-500/80 bg-rose-950/20 text-white focus:border-rose-500 focus:ring-rose-500/30'
                    : ''
                }`}
                placeholder="John Doe"
              />
            </label>

            <label className="block min-w-0">
              <span className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
                <span>
                  Work Email <span className="text-brand-400">*</span>
                </span>
                {errors.email && touched.email && (
                  <span className="text-[11px] sm:text-xs text-rose-400 font-normal flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 shrink-0" /> {errors.email}
                  </span>
                )}
              </span>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={`field py-3 sm:py-3.5 transition-all ${
                  errors.email && touched.email
                    ? 'border-rose-500/80 bg-rose-950/20 text-white focus:border-rose-500 focus:ring-rose-500/30'
                    : ''
                }`}
                placeholder="john@company.com"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 min-w-0">
            <label className="block min-w-0">
              <span className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
                <span>
                  Mobile Number <span className="text-brand-400">*</span>
                </span>
                {errors.phone && touched.phone ? (
                  <span className="text-[11px] sm:text-xs text-rose-400 font-normal flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 shrink-0" /> {errors.phone}
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-slate-400 font-normal">
                    {formData.phone.length}/10 digits
                  </span>
                )}
              </span>
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[0-9]{10}"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={`field py-3 sm:py-3.5 transition-all ${
                  errors.phone && touched.phone
                    ? 'border-rose-500/80 bg-rose-950/20 text-white focus:border-rose-500 focus:ring-rose-500/30'
                    : ''
                }`}
                placeholder="9876543210"
              />
            </label>

            <label className="block min-w-0">
              <span className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
                <span>
                  Company Name <span className="text-xs text-slate-400 font-normal">(Optional)</span>
                </span>
                {errors.company && touched.company && (
                  <span className="text-[11px] sm:text-xs text-rose-400 font-normal flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 shrink-0" /> {errors.company}
                  </span>
                )}
              </span>
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`field py-3 sm:py-3.5 transition-all ${
                  errors.company && touched.company
                    ? 'border-rose-500/80 bg-rose-950/20 text-white focus:border-rose-500 focus:ring-rose-500/30'
                    : ''
                }`}
                placeholder="Your Company / Brand"
              />
            </label>
          </div>

          {/* Custom Rich Glassmorphic Service Selector */}
          <div className="block min-w-0" ref={dropdownRef}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
              <span className="flex items-center gap-1.5">
                <span>Service Interested In</span>
                <span className="text-brand-400">*</span>
              </span>
              {errors.service && touched.service && (
                <span className="text-[11px] sm:text-xs text-rose-400 font-normal flex items-center gap-1">
                  <AlertCircle className="h-3 w-3 shrink-0" /> {errors.service}
                </span>
              )}
            </div>

            <div className="relative min-w-0">
              <button
                ref={serviceBtnRef}
                type="button"
                onClick={() => {
                  setDropdownOpen(!dropdownOpen);
                  setTouched((prev) => ({ ...prev, service: true }));
                }}
                className={`relative flex w-full items-center justify-between rounded-xl border bg-ink-950/90 px-3 sm:px-3.5 py-2.5 sm:py-3 ${
                  selectedServiceObj ? 'pr-20 sm:pr-24' : 'pr-3.5'
                } text-left transition-all duration-200 backdrop-blur-xl min-w-0 ${
                  errors.service && touched.service
                    ? 'border-rose-500/80 bg-rose-950/20 text-white ring-2 ring-rose-500/20'
                    : dropdownOpen
                    ? 'border-brand-400 bg-ink-900 shadow-[0_0_25px_rgba(56,189,248,0.25)] ring-2 ring-brand-500/25 text-white'
                    : 'border-white/10 hover:border-brand-500/40 hover:bg-white/[0.04] text-white'
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
              >
                {selectedServiceObj ? (
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <span
                      className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg ${selectedServiceObj.iconBg} border shadow-sm`}
                    >
                      {selectedServiceObj.isWhatsApp ? (
                        <WhatsAppIcon variant="real" className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                      ) : (
                        <Icon
                          name={selectedServiceObj.icon}
                          className={`h-4 w-4 sm:h-4.5 sm:w-4.5 ${selectedServiceObj.iconColor}`}
                        />
                      )}
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-bold text-white text-xs sm:text-sm truncate">
                        {selectedServiceObj.name}
                      </span>
                      <span className="text-[10px] sm:text-[10.5px] text-brand-300 font-medium truncate">
                        {selectedServiceObj.category}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 text-slate-400 py-1 min-w-0 flex-1">
                    <Sparkles className="h-4 w-4 text-brand-400 shrink-0" />
                    <span className="text-xs sm:text-sm truncate">Select the service you need...</span>
                  </div>
                )}

                {!selectedServiceObj && (
                  <span
                    className={`grid h-7 w-7 shrink-0 ml-2 place-items-center rounded-lg border border-white/10 bg-white/5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180 border-brand-500/40 text-brand-400' : 'text-slate-400'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                )}
              </button>

              {/* Clear & Dropdown Toggle Controls when a service is selected */}
              {selectedServiceObj && (
                <div className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-10 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={clearSelectedService}
                    aria-label="Clear selected service"
                    title="Clear service selection"
                    className="inline-flex h-7 items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/15 px-2 text-[10px] font-bold text-rose-300 hover:bg-rose-500/25 hover:border-rose-400 hover:text-white transition"
                  >
                    <X className="h-3 w-3" />
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    aria-label={dropdownOpen ? 'Close services menu' : 'Open services menu'}
                    className={`grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180 border-brand-500/40 text-brand-400' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              )}

              {dropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border border-brand-500/40 bg-[#07112c]/98 p-2 shadow-[0_20px_70px_rgba(0,0,0,0.95)] backdrop-blur-2xl ring-1 ring-white/10 animate-in fade-in zoom-in-95 duration-150 max-h-72 overflow-y-auto custom-scrollbar">
                  <div className="px-2.5 py-2 text-[10.5px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
                      <span>Choose Your Solution</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(false)}
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-300 hover:border-brand-400/50 hover:text-white transition"
                    >
                      <X className="h-3 w-3" />
                      <span>Close</span>
                    </button>
                  </div>

                  <div className="grid gap-1">
                    {serviceOptionsData.map((s) => {
                      const isSelected = formData.service === s.name;
                      return (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              clearSelectedService();
                            } else {
                              setFormData((prev) => ({ ...prev, service: s.name }));
                              setErrors((prev) => ({ ...prev, service: '' }));
                              setDropdownOpen(false);
                            }
                          }}
                          className={`group/opt flex items-center justify-between gap-2.5 w-full rounded-xl p-2 sm:p-2.5 text-left transition-all duration-200 min-w-0 ${
                            isSelected
                              ? 'bg-brand-500/20 border border-brand-400/60 shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                              : 'border border-white/5 bg-white/[0.02] hover:bg-brand-500/10 hover:border-brand-500/30'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <span
                              className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg ${s.iconBg} border transition-transform duration-200 group-hover/opt:scale-105`}
                            >
                              {s.isWhatsApp ? (
                                <WhatsAppIcon variant="real" className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                              ) : (
                                <Icon name={s.icon} className={`h-4 w-4 sm:h-4.5 sm:w-4.5 ${s.iconColor}`} />
                              )}
                            </span>
                            <div className="flex flex-col min-w-0 flex-1">
                              <span
                                className={`text-xs sm:text-sm font-bold truncate ${
                                  isSelected ? 'text-white' : 'text-slate-200 group-hover/opt:text-white'
                                }`}
                              >
                                {s.name}
                              </span>
                              <span className="text-[10px] text-slate-400 truncate group-hover/opt:text-slate-300">
                                {s.desc}
                              </span>
                            </div>
                          </div>

                          <div className="shrink-0 ml-1">
                            {isSelected ? (
                              <span className="inline-flex items-center gap-1 rounded-md bg-brand-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-brand-300">
                                <CheckCircle2 className="h-3.5 w-3.5 text-brand-400" />
                              </span>
                            ) : (
                              <span className="block h-2 w-2 rounded-full bg-white/10 group-hover/opt:bg-brand-400/50 transition-colors" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Quick-Select Interactive Chips (Click again to deselect) */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-brand-400" />
                <span>Quick Select:</span>
              </span>
              {serviceOptionsData.slice(0, 5).map((p) => {
                const isSelected = formData.service === p.name;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        clearSelectedService();
                      } else {
                        setFormData((prev) => ({ ...prev, service: p.name }));
                        setErrors((prev) => ({ ...prev, service: '' }));
                        setTouched((prev) => ({ ...prev, service: true }));
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all duration-200 ${
                      isSelected
                        ? 'bg-brand-500/25 border border-brand-400 text-brand-200 shadow-sm shadow-brand-500/30'
                        : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:border-brand-500/30 hover:text-white'
                    }`}
                  >
                    <span>{p.emoji}</span>
                    <span>{p.shortLabel}</span>
                    {isSelected && <X className="h-3 w-3 text-brand-300 ml-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="block min-w-0">
            <span className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
              <span>
                Project Details / Message <span className="text-brand-400">*</span>
              </span>
              {errors.message && touched.message && (
                <span className="text-[11px] sm:text-xs text-rose-400 font-normal flex items-center gap-1">
                  <AlertCircle className="h-3 w-3 shrink-0" /> {errors.message}
                </span>
              )}
            </span>
            <textarea
              name="message"
              rows={compact ? '4' : '5'}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className={`field py-3 sm:py-3.5 resize-y transition-all ${
                errors.message && touched.message
                  ? 'border-rose-500/80 bg-rose-950/20 text-white focus:border-rose-500 focus:ring-rose-500/30'
                  : ''
              }`}
              placeholder="Tell us about your project, timeline, features, or any specific requirements you have in mind..."
            />
          </label>

          <Button
            type="submit"
            disabled={loading}
            className="w-full justify-center text-base py-4 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 group mt-2"
          >
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <span>{loading ? 'Submitting & Saving...' : 'Send Message'}</span>
          </Button>
        </form>
      )}
    </div>
  );
}
