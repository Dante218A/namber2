import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Crosshair,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
} from 'lucide-react';
import { StudioTranslations } from '../i18n/translations';
import { HWDLogo } from './HWDLogo';

interface FooterSectionProps {
  t: StudioTranslations;
  attachedEstimate: string;
  onClearEstimate: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  t,
  attachedEstimate,
  onClearEstimate,
}) => {
  const [mapZoom, setMapZoom] = useState(1);
  const [selectedLandmark, setSelectedLandmark] = useState<string>('HWD Studio · Odesa');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (attachedEstimate) {
      setMessage(attachedEstimate);
      setSubmitted(false);
    }
  }, [attachedEstimate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || (!phone.trim() && !email.trim())) {
      setError(t.footer.errorRequired);
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.footer.errorEmail);
      return;
    }

    setSubmitted(true);
    onClearEstimate();
  };

  const handleResetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  const scrollToSection = (hash: string) => {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contacts" className="bg-[#1E1A16] text-[#F8F6F1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16 lg:pt-24 pb-[max(3rem,env(safe-area-inset-bottom))]">
        {/* Top Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs tracking-widest uppercase text-[#DFC59F] mb-3">
              {t.footer.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
              {t.footer.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#F8F6F1]/75 leading-relaxed">
              {t.footer.subtitle}
            </p>
          </div>
        </div>

        {/* Main Contact + Interactive Architectural Map Grid */}
        <div className="grid lg:grid-cols-12 gap-8 pb-16 border-b border-[#F8F6F1]/12">
          {/* Left: Contact Info + Interactive Studio Map */}
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6 p-5 sm:p-6 bg-[#25201B] border border-[#F8F6F1]/10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#DFC59F] mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.footer.addressLabel}</span>
                </div>
                <div className="text-sm text-[#F8F6F1]">{t.footer.addressValue}</div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#DFC59F] mb-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t.footer.hoursLabel}</span>
                </div>
                <div className="text-sm text-[#F8F6F1]">{t.footer.hoursValue}</div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#DFC59F] mb-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.footer.phoneLabel}</span>
                </div>
                <a
                  href="tel:+380487954218"
                  className="font-mono text-sm text-[#F8F6F1] hover:text-[#DFC59F] transition-colors"
                >
                  +380 (48) 795-42-18
                </a>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#DFC59F] mb-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.footer.emailLabel}</span>
                </div>
                <a
                  href="mailto:odesa@hugeworld.design"
                  className="font-mono text-sm text-[#F8F6F1] hover:text-[#DFC59F] transition-colors break-all"
                >
                  odesa@hugeworld.design
                </a>
              </div>
            </div>

            {/* Interactive Architectural Studio Map Block */}
            <div className="border border-[#F8F6F1]/12 bg-[#25201B] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#F8F6F1]/10 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-[#F8F6F1]">{t.footer.mapTitle}</div>
                  <div className="text-xs text-[#F8F6F1]/60">{t.footer.mapSubtitle}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                    aria-label={t.footer.zoomIn}
                    className="p-2.5 sm:p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center border border-[#F8F6F1]/20 hover:border-[#9E7E52] transition-colors"
                  >
                    <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                    aria-label={t.footer.zoomOut}
                    className="p-2.5 sm:p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center border border-[#F8F6F1]/20 hover:border-[#9E7E52] transition-colors"
                  >
                    <Minus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMapZoom(1);
                      setSelectedLandmark('HWD Studio · Rishelievska St, 28, Odesa');
                    }}
                    aria-label={t.footer.centerPin}
                    className="p-2.5 sm:p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center border border-[#F8F6F1]/20 hover:border-[#9E7E52] transition-colors"
                  >
                    <Crosshair className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#DFC59F]" />
                  </button>
                </div>
              </div>

              <div className="relative h-64 overflow-hidden bg-[#191512]">
                <svg
                  viewBox="0 0 560 280"
                  className="w-full h-full transition-transform duration-300 ease-out"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  {/* Architectural Urban Grid (Odesa Center Block Grid) */}
                  <g stroke="#F8F6F1" strokeOpacity="0.08" strokeWidth="1">
                    <line x1="0" y1="50" x2="560" y2="50" />
                    <line x1="0" y1="115" x2="560" y2="115" />
                    <line x1="0" y1="185" x2="560" y2="185" />
                    <line x1="0" y1="240" x2="560" y2="240" />
                    <line x1="90" y1="0" x2="90" y2="280" />
                    <line x1="190" y1="0" x2="190" y2="280" />
                    <line x1="290" y1="0" x2="290" y2="280" />
                    <line x1="410" y1="0" x2="410" y2="280" />
                  </g>

                  {/* Main Avenues */}
                  <line x1="275" y1="0" x2="275" y2="280" stroke="#9E7E52" strokeOpacity="0.45" strokeWidth="6" />
                  <line x1="0" y1="145" x2="560" y2="145" stroke="#F8F6F1" strokeOpacity="0.16" strokeWidth="4" />

                  {/* Building Footprints */}
                  <rect x="205" y="75" width="46" height="48" fill="#2D2620" stroke="#F8F6F1" strokeOpacity="0.18" />
                  <rect x="292" y="70" width="60" height="55" fill="#2D2620" stroke="#9E7E52" strokeWidth="1.2" />
                  <rect x="305" y="160" width="75" height="44" fill="#2D2620" stroke="#F8F6F1" strokeOpacity="0.14" />

                  {/* Street Names */}
                  <text x="16" y="138" fill="#F8F6F1" fillOpacity="0.45" fontSize="9" fontFamily="monospace">
                    Bunina St
                  </text>
                  <text
                    x="284"
                    y="266"
                    fill="#DFC59F"
                    fillOpacity="0.7"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    Rishelievska St
                  </text>

                  {/* Odesa Opera House Pin */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedLandmark('Odesa Opera House · 5 min walk')}
                  >
                    <circle cx="150" cy="82" r="7" fill="#25201B" stroke="#DFC59F" strokeWidth="1.5" />
                    <text x="162" y="85" fill="#F8F6F1" fillOpacity="0.8" fontSize="9" fontFamily="monospace">
                      Odesa Opera
                    </text>
                  </g>

                  {/* Studio Pin */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setSelectedLandmark('HWD Studio · Rishelievska St, 28, Odesa')}
                  >
                    <circle cx="322" cy="98" r="14" fill="#9E7E52" fillOpacity="0.25" />
                    <circle cx="322" cy="98" r="6" fill="#9E7E52" stroke="#F8F6F1" strokeWidth="1.5" />
                    <text x="340" y="101" fill="#F8F6F1" fontSize="10" fontWeight="600" fontFamily="serif">
                      Huge World of Design
                    </text>
                  </g>
                </svg>

                <div className="absolute bottom-3 left-3 right-3 sm:right-auto px-3 py-1.5 bg-[#1E1A16]/90 border border-[#F8F6F1]/15 font-mono text-[11px] text-[#DFC59F] truncate">
                  {selectedLandmark} · 46.4808° N, 30.7405° E
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Contact Form */}
          <div className="lg:col-span-6 min-w-0 bg-[#25201B] border border-[#F8F6F1]/12 p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium mb-6">
                {t.footer.formTitle}
              </h3>

              {submitted ? (
                <div className="p-8 border border-[#9E7E52]/50 bg-[#1E1A16] space-y-4">
                  <CheckCircle2 className="w-8 h-8 text-[#DFC59F]" />
                  <h4 className="font-serif text-2xl font-medium text-[#F8F6F1]">
                    {t.footer.successTitle}
                  </h4>
                  <p className="text-sm text-[#F8F6F1]/75 leading-relaxed">
                    {t.footer.successText}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-2 px-5 py-2.5 text-xs font-medium border border-[#F8F6F1]/25 hover:border-[#9E7E52] transition-colors"
                  >
                    {t.footer.newRequestBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {attachedEstimate && (
                    <div className="px-4 py-2.5 bg-[#9E7E52]/20 border border-[#9E7E52]/45 text-xs font-mono text-[#DFC59F]">
                      {t.footer.estimateAttached}
                    </div>
                  )}

                  <div>
                    <input
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.footer.namePlaceholder}
                      className="w-full px-4 py-3 bg-[#1E1A16] border border-[#F8F6F1]/15 text-base sm:text-sm text-[#F8F6F1] placeholder:text-[#F8F6F1]/45 focus:outline-none focus:border-[#9E7E52]"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.footer.phonePlaceholder}
                      className="w-full px-4 py-3 bg-[#1E1A16] border border-[#F8F6F1]/15 text-base sm:text-sm text-[#F8F6F1] placeholder:text-[#F8F6F1]/45 focus:outline-none focus:border-[#9E7E52]"
                    />
                    <input
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.footer.emailPlaceholder}
                      className="w-full px-4 py-3 bg-[#1E1A16] border border-[#F8F6F1]/15 text-base sm:text-sm text-[#F8F6F1] placeholder:text-[#F8F6F1]/45 focus:outline-none focus:border-[#9E7E52]"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.footer.messagePlaceholder}
                      className="w-full px-4 py-3 bg-[#1E1A16] border border-[#F8F6F1]/15 text-base sm:text-sm text-[#F8F6F1] placeholder:text-[#F8F6F1]/45 focus:outline-none focus:border-[#9E7E52] resize-y"
                    />
                  </div>

                  {error && (
                    <div className="text-xs text-[#F2B8A2] font-medium" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#9E7E52] text-[#F8F6F1] hover:bg-[#826640] transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.footer.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Bottom Footer Links & Copyright */}
        <div className="pt-10 grid md:grid-cols-12 gap-8 items-start text-xs text-[#F8F6F1]/65">
          <div className="md:col-span-5 space-y-3">
            <HWDLogo variant="light" />
            <p className="max-w-sm leading-relaxed">
              © {new Date().getFullYear()} Huge World of Design. {t.footer.rights}
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono uppercase tracking-wider text-[#DFC59F] mb-3">
              {t.footer.navigationTitle}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: t.nav.about, href: '#about' },
                { label: t.nav.services, href: '#services' },
                { label: t.nav.works, href: '#works' },
                { label: t.nav.examples, href: '#examples' },
                { label: t.nav.objects, href: '#objects' },
                { label: t.nav.steps, href: '#steps' },
                { label: t.nav.calculator, href: '#calculator' },
                { label: t.nav.contacts, href: '#contacts' },
              ].map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToSection(link.href)}
                  className="text-left hover:text-[#F8F6F1] transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono uppercase tracking-wider text-[#DFC59F] mb-3">
              {t.footer.socialsTitle}
            </div>
            <div className="flex flex-col gap-2">
              {['Instagram', 'Behance', 'Pinterest', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#contacts"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contacts');
                  }}
                  className="hover:text-[#F8F6F1] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
