import React, { useState, useEffect } from 'react';
import { TentPage } from './components/TentPage';
import { StoryPage } from './components/StoryPage';
import { AdvocacyPage } from './components/AdvocacyPage';
import { ContactPage } from './components/ContactPage';
import { Chatbot } from './components/Chatbot';
import { translations } from './translations';
import { ViewState, Language, Content } from './types';
import { ShieldCheck, Users, Calendar, Globe } from 'lucide-react';

const BG_IMAGES = [
  "https://images.unsplash.com/photo-1544081665-6712368c1995?q=80&w=2574&auto=format&fit=crop", // Desert Night
  "https://images.unsplash.com/photo-1489549132488-d00b7eee80f1?q=80&w=2574&auto=format&fit=crop", // Stars
  "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?q=80&w=2564&auto=format&fit=crop", // Dark Dunes
];

const App: React.FC = () => {
  // Initialize language from localStorage to persist preference
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app_lang');
      if (saved && ['ar', 'en', 'fr', 'es', 'de', 'it'].includes(saved)) {
        return saved as Language;
      }
    }
    return 'ar';
  });

  const [view, setView] = useState<ViewState>('home');
  const [daysCount, setDaysCount] = useState(0);
  const [supportersCount, setSupportersCount] = useState(12450);
  const [volunteersCount, setVolunteersCount] = useState(342);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Derived state for current content
  const content = translations[lang];
  const isRTL = content.meta.dir === 'rtl';

  // Apply Directionality and Title & Persist Language
  useEffect(() => {
    document.documentElement.dir = content.meta.dir;
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    localStorage.setItem('app_lang', lang);
  }, [lang, content]);

  // Handle Mount Animation (Anti-flash)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Background Slider Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % BG_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Counter Logic
  useEffect(() => {
    const startDate = new Date('2023-01-01');
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysCount(diffDays);

    const interval = setInterval(() => {
      setSupportersCount(prev => prev + Math.floor(Math.random() * 2));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const renderView = () => {
    switch (view) {
      case 'tent': return <TentPage onBack={() => setView('home')} content={content.tent} isRTL={isRTL} />;
      case 'story': return <StoryPage onBack={() => setView('home')} content={content.story} isRTL={isRTL} />;
      case 'campaign': return <AdvocacyPage onBack={() => setView('home')} content={content.advocacy} isRTL={isRTL} />;
      case 'contact': return <ContactPage onBack={() => setView('home')} content={content.contact} isRTL={isRTL} />;
      default: return <LandingPage setView={setView} content={content.landing} isRTL={isRTL} />;
    }
  };

  return (
    <div className={`min-h-screen bg-night-950 font-sans text-night-50 relative overflow-hidden flex flex-col transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'} ${isRTL ? 'rtl' : 'ltr'}`}>
      
      {/* Dynamic Background Layer (Slider) */}
      <div className="fixed inset-0 z-0 bg-black pointer-events-none">
        {BG_IMAGES.map((img, index) => (
           <div 
             key={img}
             className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out ${index === currentBgIndex ? 'opacity-50' : 'opacity-0'}`}
             style={{ backgroundImage: `url(${img})` }}
           />
        ))}
      </div>

      {/* Mirage & Effects Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         {/* Noise Texture */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
         {/* Watery/Mirage Gradient Overlay */}
         <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-gradient-to-t from-blue-900/40 via-transparent to-black/60 animate-pulse-slow"></div>
         {/* Blur for depth */}
         <div className="absolute inset-0 backdrop-blur-[1px]"></div>
      </div>

      {/* Header: Lang Selector & Branding */}
      <header className="fixed top-0 w-full z-40 p-4 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto bg-night-900/80 backdrop-blur border border-gray-800 rounded-full flex items-center gap-2 hover:border-hope-600 transition-colors overflow-hidden">
          <div className="px-3 py-2 flex items-center gap-2 border-r border-gray-700">
             <Globe size={16} className="text-gray-400" />
          </div>
          <div className="flex text-[10px] font-bold text-gray-400">
             {(['ar', 'en', 'fr', 'es', 'de', 'it'] as Language[]).map((l) => (
                <button 
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-2 hover:bg-gray-800 hover:text-white transition-colors uppercase ${lang === l ? 'text-hope-500 bg-gray-800' : ''}`}
                >
                  {l}
                </button>
             ))}
          </div>
        </div>
        
        {/* Branding */}
        <div className="hidden md:block text-xs text-gray-400 font-serif tracking-widest opacity-70">AL-DIHANI JUSTICE PLATFORM</div>
      </header>

      {/* Main View Render */}
      <div className="relative z-10 flex-1 flex flex-col">
        {renderView()}
      </div>

      {/* Floating Counters (Bottom Right) - Only on Home */}
      {view === 'home' && (
        <div className="fixed bottom-6 right-6 z-40 bg-night-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex gap-6 items-center shadow-2xl animate-slide-in-right">
             <FooterCounter label={content.landing.counters.days} count={daysCount} highlight />
             <div className="w-px h-8 bg-white/10"></div>
             <FooterCounter label={content.landing.counters.supporters} count={supportersCount} />
             <div className="w-px h-8 bg-white/10 hidden sm:block"></div>
             <div className="hidden sm:block">
               <FooterCounter label={content.landing.counters.volunteers} count={volunteersCount} />
             </div>
        </div>
      )}

      {/* Subtle Legal Text (Bottom Center) - Only on Home */}
      {view === 'home' && (
         <div className="fixed bottom-2 left-0 w-full text-center z-30 pointer-events-none">
           <span className="text-[10px] text-gray-500/50 mix-blend-plus-lighter">{content.footer.legal}</span>
         </div>
      )}

      {/* Chatbot Overlay */}
      <Chatbot content={content.chatbot} />
    </div>
  );
};

// --- Sub Components ---

const LandingPage: React.FC<{ setView: (v: ViewState) => void, content: Content['landing'], isRTL: boolean }> = ({ setView, content, isRTL }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 relative animate-fade-in min-h-screen pb-32">
      
      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        
        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-2xl tracking-wide mb-2">
          {isRTL ? 'العدالة لعائلة الديحاني' : 'Justice for Al-Dihani'}
        </h1>

        {/* Manifesto Card */}
        <div className="relative p-8 md:p-12 rounded-2xl bg-night-900/30 backdrop-blur-sm border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group hover:bg-night-900/40 transition-colors duration-500">
          <p className="text-lg md:text-2xl leading-loose font-serif text-gray-100 text-shadow-sm">
            {content.intro}
          </p>
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-sun-400 font-bold font-sans text-sm md:text-base tracking-widest uppercase glow-sm">
              {content.slogan}
            </p>
          </div>
          
          {/* Aesthetic Corners */}
          <CornerDecoration position="tl" />
          <CornerDecoration position="tr" />
          <CornerDecoration position="bl" />
          <CornerDecoration position="br" />
        </div>

        {/* Radial Menu Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 mt-12">
            <RadialButton label={content.buttons.story} onClick={() => setView('story')} />
            <RadialButton label={content.buttons.tent} onClick={() => setView('tent')} />
            <RadialButton label={content.buttons.campaign} onClick={() => setView('campaign')} primary />
            <RadialButton label={content.buttons.contact} onClick={() => setView('contact')} />
        </div>

      </div>
    </div>
  );
};

const RadialButton: React.FC<{ label: string; onClick: () => void; primary?: boolean }> = ({ label, onClick, primary }) => (
  <button
    onClick={onClick}
    className={`
      w-28 h-28 md:w-36 md:h-36 rounded-full flex items-center justify-center text-center p-2 transition-all duration-500
      border relative group overflow-hidden hover:-translate-y-2 hover:scale-105
      ${primary 
        ? 'bg-hope-900/20 border-hope-500/50 text-hope-100 shadow-[0_0_30px_rgba(16,185,129,0.3)]' 
        : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/30 hover:bg-white/10'}
    `}
  >
     <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${primary ? 'bg-hope-600/20' : 'bg-white/5'}`}></div>
     <span className="font-serif text-lg md:text-xl font-bold relative z-10">{label}</span>
     {primary && <div className="absolute inset-0 border border-hope-400/30 rounded-full animate-pulse-slow"></div>}
  </button>
);

const FooterCounter: React.FC<{ label: string; count: number; highlight?: boolean }> = ({ label, count, highlight }) => (
  <div className="flex flex-col items-center min-w-[80px]">
    <span className={`text-2xl md:text-3xl font-bold font-serif leading-none ${highlight ? 'text-sun-400' : 'text-white'}`}>
      {count.toLocaleString('en-US')}
    </span>
    <span className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">{label}</span>
  </div>
);

const CornerDecoration: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const styles = {
    tl: "top-0 left-0 border-t border-l rounded-tl-lg",
    tr: "top-0 right-0 border-t border-r rounded-tr-lg",
    bl: "bottom-0 left-0 border-b border-l rounded-bl-lg",
    br: "bottom-0 right-0 border-b border-r rounded-br-lg",
  };
  return <div className={`absolute w-4 h-4 border-sun-500/50 ${styles[position]} opacity-50`}></div>;
};

export default App;