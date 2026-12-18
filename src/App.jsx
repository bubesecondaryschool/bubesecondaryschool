import React, { useState, useEffect, createContext, useContext, useMemo } from 'react';

const MAPS_URL = 'https://maps.app.goo.gl/NZmSRjJyxexiXQj56?g_st=atm';
const SCHOOL_EMAIL = 'bubesecondaryschool@gmail.com';
const DIRECTOR_EMAIL = 'mustafakasim0011@gmail.com';
const DIRECTOR_PHONE = '+251936701400';

const FONT_STYLESHEET_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&display=swap';
const TAILWIND_CDN_URL = 'https://cdn.tailwindcss.com';

const RESET_CSS = `
  html, body, #root {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    min-height: 100vh !important;
    background-color: #FAF8F3 !important;
    color: #1F2933 !important;
    text-align: left !important;
  }
  :where(button) {
    background-color: transparent;
    border: none;
    padding: 0;
    color: inherit;
    cursor: pointer;
  }
`;

// Lightweight inline SVG icons to avoid external icon bundle mismatches.
const MapPin = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Mail = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Phone = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const Menu = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const X = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const translations = {
  en: {
    schoolShort: 'Bube Secondary School',
    schoolFull: 'M/B Sadarkaa 2ffaa Bubbee / Bube Secondary School',
    nav: {
      home: 'Home',
      about: 'About',
      visionMission: 'Vision and Mission',
      contact: 'Contact',
    },
    home: {
      principle:
        'Education is not merely a means of individual advancement; it is a foundation upon which communities can transform their future.',
      aboutCta: 'About',
      visionMissionCta: 'Vision and Mission',
      contactCta: 'Contact',
    },
    about: {
      title: 'About',
      p1: 'Bube Secondary School is located in a small town named Magaalaa Bubbee. It was established in 2008 Ethiopian Calendar (2015 Gregorian Calendar) to enable local residents to pursue their education within their hometown, without having to leave their families and local communities in search of educational opportunities.',
      p2: 'The establishment of the school was intended to make education more accessible and simplify the path to learning for the surrounding community.',
      directorLabel: 'Current School Director',
      directorName: 'Mustafa Kasim',
    },
    visionMission: {
      title: 'Vision and Mission',
      missionTitle: 'Mission',
      missionText:
        'Our mission is to educate local students, support them in achieving their educational aspirations, and contribute to building a community founded upon knowledge and composed of educated individuals.',
      visionTitle: 'Vision',
      visionText:
        'Our vision is to develop students who will contribute to transforming their local community for the better.',
    },
    contact: {
      title: 'Contact',
      addressLabel: 'Address',
      addressValue: 'Magaalaa Bubbee, Guba Koricha, Oromia, Ethiopia.',
      locateBtn: 'Locate the Exact Address',
      schoolEmailLabel: 'School Email',
      directorEmailLabel: "Director's Email",
      directorPhoneLabel: "Director's Phone Number",
    },
  },
  om: {
    schoolShort: 'M/B Sadarkaa 2ffaa Bubbee',
    schoolFull: 'M/B Sadarkaa 2ffaa Bubbee / Bube Secondary School',
    nav: {
      home: 'Mana',
      about: 'Waa’ee Keenya',
      visionMission: 'Mul’ata fi Ergama',
      contact: 'Quunnamtii',
    },
    home: {
      principle:
        'Barnootni guddina dhuunfaa qofa osoo hin taane; bu’uura hawaasni egeree isaa irratti jijjiiruu danda’uudha.',
      aboutCta: 'Waa’ee Keenya',
      visionMissionCta: 'Mul’ata fi Ergama',
      contactCta: 'Quunnamtii',
    },
    about: {
      title: 'Waa’ee Keenya',
      p1: 'Manni Barumsaa Sadarkaa 2ffaa Bubbee magaalaa xiqoo Magaalaa Bubbee jedhamtu keessatti argama. Bara 2008 A.L.I (2015 G.C) jiraattonni naannoo maatii fi hawaasa isaanii osoo hin dhiisin magaalaa isaanii keessatti barnoota isaanii akka hordofan dandeessisuuf hundeeffame.',
      p2: 'Hundeeffamni mana barumsaa kanaa barnoota hawaasa naannootiif caalaatti qaqqabamaa taasisuu fi karaa barnootaa salphisuuf yaadameeti.',
      directorLabel: 'Hogganaa Mana Barumsaa Yeroo Ammaa',
      directorName: 'Mustafa Kasim',
    },
    visionMission: {
      title: 'Mul’ata fi Ergama',
      missionTitle: 'Ergama',
      missionText:
        'Ergamni keenya barattoota naannoo barsiisuu, hawwii barnoota isaanii akka galmaan ga’an deeggaruu, fi hawaasa beekumsa irratti hundaa’ee fi namoota baratan irraa ijaarame ijaaruuf gumaachuudha.',
      visionTitle: 'Mul’ata',
      visionText:
        'Mul’anni keenya barattoota hawaasa naannoo isaanii gara fooyya’aatti jijjiiruuf gumaachan horachuudha.',
    },
    contact: {
      title: 'Quunnamtii',
      addressLabel: 'Teessoo',
      addressValue: 'Magaalaa Bubbee, Gubaa Qorichaa, Oromiyaa, Itoophiyaa.',
      locateBtn: 'Bakka Sirrii Ilaali',
      schoolEmailLabel: 'Imeelii Mana Barumsaa',
      directorEmailLabel: 'Imeelii Hogganaa',
      directorPhoneLabel: 'Lakkoofsa Bilbilaa Hogganaa',
    },
  },
};

const LanguageContext = createContext(null);

function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = useMemo(() => translations[lang], [lang]);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

const useLanguage = () => useContext(LanguageContext);

// Ensures fonts, Tailwind fallback, and reset rules exist once without duplicating nodes.
function ensureDocumentAssets() {
  try {
    if (!document.getElementById('bube-fonts')) {
      const fontLink = document.createElement('link');
      fontLink.id = 'bube-fonts';
      fontLink.rel = 'stylesheet';
      fontLink.href = FONT_STYLESHEET_URL;
      document.head.appendChild(fontLink);
    }

    if (!document.getElementById('tailwind-cdn')) {
      const script = document.createElement('script');
      script.id = 'tailwind-cdn';
      script.src = TAILWIND_CDN_URL;
      document.head.appendChild(script);
    }

    if (!document.getElementById('bube-reset-style')) {
      const style = document.createElement('style');
      style.id = 'bube-reset-style';
      style.textContent = RESET_CSS;
      document.head.appendChild(style);
    }
  } catch {
    // Ignore DOM errors in non-browser contexts.
  }
}

function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className="inline-flex items-center border border-[#1B4332]/25 rounded overflow-hidden text-xs font-medium"
      role="group"
      aria-label="Language switcher"
    >
      {(['en', 'om']).map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`px-2.5 py-1 transition-colors uppercase ${
            lang === code
              ? 'bg-[#1B4332] text-[#FAF8F3]'
              : 'bg-transparent text-[#1B4332] hover:bg-[#1B4332]/5'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

function Navbar({ activePage, onNavigate }) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'vision-mission', label: t.nav.visionMission },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3] border-b border-[#C89B3C]/35">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => handleSelect('home')}
          className="text-sm sm:text-base font-semibold text-[#1B4332] text-left leading-tight"
          style={{ fontFamily: "'Lora', Georgia, serif" }}
        >
          {t.schoolShort}
        </button>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleSelect(link.id)}
              className={`text-sm pb-1 transition-colors border-b-2 ${
                activePage === link.id
                  ? 'text-[#1B4332] font-semibold border-[#C89B3C]'
                  : 'text-[#1F2933]/80 border-transparent hover:text-[#1B4332]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-[#1B4332]"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-[#C89B3C]/25 bg-[#FAF8F3] px-4 py-3 space-y-1">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleSelect(link.id)}
              className={`block w-full text-left py-2 text-sm px-2 rounded ${
                activePage === link.id
                  ? 'text-[#1B4332] font-semibold bg-[#1B4332]/5 border-l-2 border-[#C89B3C]'
                  : 'text-[#1F2933] hover:text-[#1B4332]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

function SectionHeading({ title }) {
  return (
    <>
      <h1
        className="text-3xl sm:text-4xl font-semibold text-[#1B4332] mb-6"
        style={{ fontFamily: "'Lora', Georgia, serif" }}
      >
        {title}
      </h1>
      <div className="w-16 h-[2px] bg-[#C89B3C] mb-8" />
    </>
  );
}

function HomeView({ t, onNavigate }) {
  return (
    <section className="py-20 sm:py-28">
      <h1
        className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1B4332] leading-tight"
        style={{ fontFamily: "'Lora', Georgia, serif" }}
      >
        {t.schoolFull}
      </h1>
      <div className="w-16 h-[2px] bg-[#C89B3C] my-8" />
      <blockquote
        className="text-lg sm:text-2xl text-[#1F2933] leading-relaxed italic max-w-2xl"
        style={{ fontFamily: "'Lora', Georgia, serif" }}
      >
        “{t.home.principle}”
      </blockquote>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button
          onClick={() => onNavigate('about')}
          className="px-5 py-2.5 bg-[#1B4332] text-[#FAF8F3] text-sm font-medium rounded hover:bg-[#163628] transition-colors"
        >
          {t.home.aboutCta}
        </button>
        <button
          onClick={() => onNavigate('vision-mission')}
          className="px-5 py-2.5 border border-[#1B4332] text-[#1B4332] text-sm font-medium rounded hover:bg-[#1B4332] hover:text-[#FAF8F3] transition-colors"
        >
          {t.home.visionMissionCta}
        </button>
        <button
          onClick={() => onNavigate('contact')}
          className="px-5 py-2.5 border border-[#1B4332] text-[#1B4332] text-sm font-medium rounded hover:bg-[#1B4332] hover:text-[#FAF8F3] transition-colors"
        >
          {t.home.contactCta}
        </button>
      </div>
    </section>
  );
}

function AboutView({ t }) {
  return (
    <section className="py-16 sm:py-24">
      <SectionHeading title={t.about.title} />
      <div className="space-y-4 text-base text-[#1F2933]/90 leading-7 max-w-2xl">
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
      </div>
      <div className="mt-10 pt-6 border-t border-[#C89B3C]/35 max-w-2xl">
        <p className="text-xs uppercase tracking-wider text-[#C89B3C] font-medium">
          {t.about.directorLabel}
        </p>
        <p
          className="text-xl font-semibold text-[#1B4332] mt-1"
          style={{ fontFamily: "'Lora', Georgia, serif" }}
        >
          {t.about.directorName}
        </p>
      </div>
    </section>
  );
}

function VisionMissionView({ t }) {
  const cards = [
    { title: t.visionMission.missionTitle, text: t.visionMission.missionText },
    { title: t.visionMission.visionTitle, text: t.visionMission.visionText },
  ];

  return (
    <section className="py-16 sm:py-24">
      <SectionHeading title={t.visionMission.title} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {cards.map((card) => (
          <div key={card.title} className="border border-[#C89B3C]/40 rounded p-6 bg-[#FAF8F3]">
            <h2
              className="text-xl font-semibold text-[#1B4332] pb-2 mb-3 border-b border-[#C89B3C]/40"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              {card.title}
            </h2>
            <p className="text-base text-[#1F2933]/90 leading-7">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactView({ t }) {
  const contacts = [
    { icon: Mail, label: t.contact.schoolEmailLabel, href: `mailto:${SCHOOL_EMAIL}`, value: SCHOOL_EMAIL, breakAll: true },
    { icon: Mail, label: t.contact.directorEmailLabel, href: `mailto:${DIRECTOR_EMAIL}`, value: DIRECTOR_EMAIL, breakAll: true },
    { icon: Phone, label: t.contact.directorPhoneLabel, href: `tel:${DIRECTOR_PHONE}`, value: DIRECTOR_PHONE, breakAll: false },
  ];

  return (
    <section className="py-16 sm:py-24">
      <SectionHeading title={t.contact.title} />
      <div className="space-y-6 max-w-2xl">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#C89B3C] font-medium mb-1">
            {t.contact.addressLabel}
          </p>
          <p className="text-base text-[#1F2933]">{t.contact.addressValue}</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 px-4 py-2 border border-[#1B4332] text-[#1B4332] text-sm font-medium rounded hover:bg-[#1B4332] hover:text-[#FAF8F3] transition-colors"
          >
            <MapPin className="w-4 h-4" />
            {t.contact.locateBtn}
          </a>
        </div>

        <div className="pt-5 border-t border-[#C89B3C]/30 space-y-4">
          {contacts.map(({ icon: Icon, label, href, value, breakAll }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#C89B3C] font-medium">{label}</p>
                <a
                  href={href}
                  className={`text-base text-[#1B4332] hover:underline ${breakAll ? 'break-all' : ''}`}
                >
                  {value}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WebsiteContent() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    ensureDocumentAssets();
  }, []);

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1F2933]"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6">
        {activePage === 'about' && <AboutView t={t} />}
        {activePage === 'vision-mission' && <VisionMissionView t={t} />}
        {activePage === 'contact' && <ContactView t={t} />}
        {activePage === 'home' && <HomeView t={t} onNavigate={navigate} />}
      </main>

      <footer className="border-t border-[#C89B3C]/35 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-sm text-[#1F2933]/75">
          © {new Date().getFullYear()} {t.schoolFull}
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <WebsiteContent />
    </LanguageProvider>
  );
}