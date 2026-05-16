import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Beer, 
  Calendar, 
  Music, 
  Palette, 
  Trophy, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook,
  MessageCircle,
  Menu as MenuIcon,
  X,
  ChevronRight,
  ChevronDown,
  Globe
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from './supabase';
import './i18n';

// Images mapping
const IMAGES = {
  entrance: '/Puerta.jpeg',
  interior_ceiling: '/Interior.jpeg',
  bar_shelf: '/Barra.jpeg',
  tiffany_lamp: '/Interior 5.jpeg',
  art_exhibit: '/Interior 10.jpeg',
  burger: '/Comida.jpeg',
  empanadas: '/Comida 2.jpeg',
  chicken: '/Comida 3.jpeg',
  pastel: '/Comida 4.jpeg',
  sandwich: '/Comida 5.jpeg',
  chocotorta: '/Comida 6.jpeg',
  cocktail_tiffany: '/Trago.jpeg',
  mojito: '/Trago 2.jpeg',
  martinis: '/Trago 3.jpeg',
  colorful_cocktails: '/Trago 4.jpeg',
  beer: '/Barra 2.jpeg',
  interior_wide: '/Interior 8.jpeg',
  bar_mirror: '/Interior 9.jpeg',
  menu_1: '/Menu.jpeg',
  menu_2: '/Menu 2.jpeg',
  menu_3: '/Menu 3.jpeg',
  menu_4: '/Menu 4.jpeg',
  menu_5: '/Menu 5.jpeg',
  menu_6: '/Menu 6.jpeg',
  menu_7: '/Menu 7.jpeg',
  picada: '/Comida 7.jpeg',
  pizza: '/Comida 8.jpeg',
  risotto: '/Comida 9.jpeg',
  salad: '/Comida 10.jpeg',
  bar_vibe: '/Interior 4.jpeg',
  location_photo: '/ubicacion_1.png'
};

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/barbarobar',
  facebook: 'https://www.facebook.com/barbarobar.bar.notable',
  whatsapp: 'https://wa.me/5491150977222'
};

export default function App() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showFullMenu, setShowFullMenu] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    fecha: '',
    hora: '12:00 (Almuerzo)',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('reservas')
        .insert([
          {
            nombre: formData.nombre,
            email: formData.email,
            fecha: formData.fecha,
            hora: formData.hora,
            mensaje: formData.mensaje
          }
        ]);

      if (error) throw error;
      
      setSubmitStatus('success');
      setFormData({
        nombre: '',
        email: '',
        fecha: '',
        hora: '12:00 (Almuerzo)',
        mensaje: ''
      });
      
      // Ocultar el mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Error inserting reservation:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: t('nav.history'), href: '#historia' },
    { name: t('nav.menu'), href: '#menu' },
    { name: t('nav.events'), href: '#eventos' },
    { name: t('nav.reservations'), href: '#reservas' },
    { name: t('nav.location'), href: '#ubicacion' },
  ];

  const languages = [
    { code: 'es', name: 'ES', flag: '🇦🇷' },
    { code: 'en', name: 'EN', flag: '🇺🇸' },
    { code: 'pt', name: 'PT', flag: '🇧🇷' }
  ];

  return (
    <div className="min-h-screen selection:bg-barbaro-gold selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-barbaro-wood/95 backdrop-blur-sm py-4 shadow-xl' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-barbaro-cream">
          <a href="#" className="font-serif text-3xl font-bold tracking-tighter flex flex-col leading-none">
            <span className="text-barbaro-gold uppercase font-serif">BARBARO</span>
            <span className="text-sm tracking-[0.3em] font-sans font-light ml-1">BAR 1969</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-display uppercase tracking-widest hover:text-barbaro-gold transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-barbaro-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <div className="flex gap-4 border-l border-barbaro-cream/20 pl-10">
              {languages.map((lang) => (
                <button 
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`text-xs font-display transition-all ${i18n.language === lang.code ? 'text-barbaro-gold font-bold scale-110 underline decoration-2' : 'opacity-50 hover:opacity-100 hover:scale-105'}`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-barbaro-cream" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <MenuIcon size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-[60] bg-barbaro-wood flex flex-col items-center justify-center gap-10 md:hidden"
            >
              <button className="absolute top-8 right-6 text-barbaro-cream" onClick={() => setIsMenuOpen(false)}>
                <X size={40} />
              </button>

              <div className="flex gap-6 mb-10">
                {languages.map((lang) => (
                  <button 
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`flex flex-col items-center gap-2 ${i18n.language === lang.code ? 'text-barbaro-gold font-bold scale-125' : 'text-barbaro-cream/50'}`}
                  >
                    <span className="text-2xl">{lang.flag}</span>
                    <span className="text-xs font-display">{lang.name}</span>
                  </button>
                ))}
              </div>

              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif italic text-barbaro-cream hover:text-barbaro-gold"
                >
                  {link.name}
                </a>
              ))}

              <div className="flex gap-10 mt-10 text-barbaro-gold">
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={32} /></a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={32} /></a>
                <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={32} /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.entrance} 
            alt="Entrada Barbaro Bar" 
            className="w-full h-full object-cover scale-105"
            loading="eager"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 vintage-overlay opacity-80"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-barbaro-gold font-display uppercase tracking-[0.5em] text-sm mb-6 block drop-shadow-lg">
              {t('hero.since')}
            </span>
            <h1 className="text-7xl md:text-9xl font-serif text-barbaro-cream mb-8 leading-none drop-shadow-2xl uppercase">
              BARBARO <span className="italic font-light">BAR</span>
            </h1>
            <p className="text-barbaro-cream/90 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-10 leading-relaxed px-4">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#reservas" className="bg-barbaro-gold text-barbaro-wood px-10 py-4 font-display font-medium uppercase tracking-widest hover:bg-barbaro-cream transition-all duration-300 transform hover:-translate-y-1">
                {t('hero.book')}
              </a>
              <a href="#menu" className="border border-barbaro-cream/50 text-barbaro-cream px-10 py-4 font-display font-medium uppercase tracking-widest hover:bg-barbaro-cream/10 transition-all duration-300">
                {t('hero.seeMenu')}
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-barbaro-cream/50 pointer-events-none"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Historia Section */}
      <section id="historia" className="py-24 px-6 md:py-32 bg-barbaro-cream overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h2 className="text-sm font-display uppercase tracking-[0.3em] text-barbaro-accent mb-4">{t('history.badge')}</h2>
            <h3 className="text-5xl md:text-6xl font-serif mb-8 text-barbaro-wood leading-tight flex flex-col md:flex-row items-center gap-6">
              <span>{t('history.title').split(' ').map((word, i) => i === 3 ? <span key={i} className="italic text-barbaro-gold">{word} </span> : word + ' ')}</span>
              <img src={IMAGES.bar_vibe} alt="Bar Vibe" className="w-24 h-24 object-cover rounded-full border-2 border-barbaro-gold shadow-lg" referrerPolicy="no-referrer" />
            </h3>
            <div className="space-y-6 text-barbaro-wood/80 leading-relaxed text-lg font-light">
              <p>{t('history.p1')}</p>
              <p>{t('history.p2')}</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8 pt-8 border-t border-barbaro-gold/20">
              <div>
                <span className="block text-3xl font-serif text-barbaro-gold">1969</span>
                <span className="text-xs font-display uppercase tracking-wider opacity-60">{t('history.foundation')}</span>
              </div>
              <div>
                <span className="block text-3xl font-serif text-barbaro-gold uppercase">Notable</span>
                <span className="text-xs font-display uppercase tracking-wider opacity-60">{t('history.notable')}</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl skew-y-1">
              <img 
                src={IMAGES.interior_ceiling} 
                alt="Techo artístico Barbaro" 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-barbaro-accent/10 rounded-full blur-3xl z-[-1]"></div>
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-barbaro-gold/10 rounded-full blur-3xl z-[-1]"></div>
          </motion.div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section id="menu" className="py-24 bg-barbaro-wood text-barbaro-cream transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
            <div>
              <h2 className="text-sm font-display uppercase tracking-[0.3em] text-barbaro-gold mb-4">{t('menuSection.badge')}</h2>
              <h3 className="text-5xl font-serif italic">{t('menuSection.title')}</h3>
            </div>
            <p className="max-w-md text-barbaro-cream/60 font-light italic">
              {t('menuSection.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                key: 'kitchen',
                img: IMAGES.pastel,
                icon: Utensils
              },
              { 
                key: 'cocktails',
                img: IMAGES.cocktail_tiffany,
                icon: Beer
              },
              { 
                key: 'executive',
                img: IMAGES.chicken,
                icon: Clock
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                  <img 
                    src={item.img} 
                    alt={t(`menuSection.items.${item.key}.title`)} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-barbaro-wood/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  <item.icon className="absolute top-4 right-4 text-barbaro-gold opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                </div>
                <h4 className="text-2xl font-serif mb-2">{t(`menuSection.items.${item.key}.title`)}</h4>
                <p className="text-barbaro-cream/60 font-light leading-relaxed">{t(`menuSection.items.${item.key}.desc`)}</p>
                <button 
                  onClick={() => setShowFullMenu(true)}
                  className="mt-4 flex items-center gap-2 text-barbaro-gold font-display text-xs uppercase tracking-[0.2em] hover:gap-4 transition-all"
                >
                  {t('menuSection.viewMore')} <ChevronRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 flex overflow-x-auto pb-8 gap-6 no-scrollbar">
            {[
              IMAGES.burger, 
              IMAGES.empanadas, 
              IMAGES.sandwich, 
              IMAGES.picada, 
              IMAGES.pizza, 
              IMAGES.risotto, 
              IMAGES.chocotorta, 
              IMAGES.mojito
            ].map((img, i) => (
              <div key={i} className="min-w-[250px] aspect-square overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-500">
                <img src={img} alt="Plato Barbaro" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Menu Modal (Gallery) */}
      <AnimatePresence>
        {showFullMenu && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-barbaro-wood/98 overflow-y-auto pt-24 pb-12 px-6"
          >
            <button 
              onClick={() => setShowFullMenu(false)}
              className="fixed top-8 right-8 text-barbaro-gold hover:text-white transition-colors z-[110]"
            >
              <X size={48} />
            </button>

            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center mb-16">
                <h2 className="text-sm font-display uppercase tracking-[0.4em] text-barbaro-gold mb-4">Carta Completa</h2>
                <h3 className="text-5xl font-serif text-white italic">Menú & Cava</h3>
                {i18n.language !== 'es' && (
                  <p className="mt-4 text-barbaro-gold/60 font-serif italic text-lg">
                    {i18n.language === 'en' ? 'Images in Spanish - Contact staff for any questions' : 'Imagens em espanhol - Contate o staff se tiver dúvidas'}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-16">
                {[
                  IMAGES.menu_1, IMAGES.menu_2, IMAGES.menu_3, IMAGES.menu_4,
                  IMAGES.menu_5, IMAGES.menu_6, IMAGES.menu_7
                ].map((img, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative group bg-barbaro-surface/5 p-4 rounded-sm border border-white/10"
                  >
                    <img 
                      src={img} 
                      alt={`Menú Página ${i + 1}`} 
                      className="w-full h-auto shadow-2xl rounded-sm"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Events & Art Section */}
      <section id="eventos" className="py-24 bg-barbaro-surface relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src={IMAGES.art_exhibit} alt="Arte" className="w-full h-64 object-cover rounded-sm" referrerPolicy="no-referrer" />
                <img src={IMAGES.interior_wide} alt="Ambiente" className="w-full h-80 object-cover rounded-sm" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4 pt-12">
                <img src={IMAGES.tiffany_lamp} alt="Tiffany" className="w-full h-80 object-cover rounded-sm" referrerPolicy="no-referrer" />
                <img src={IMAGES.bar_mirror} alt="Decor" className="w-full h-64 object-cover rounded-sm" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-barbaro-gold rotate-12 flex items-center justify-center text-center p-4 shadow-xl">
               <span className="font-display font-bold uppercase text-[10px] tracking-widest text-barbaro-wood leading-none">
                 {t('experiences.notableBar')}
               </span>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-display uppercase tracking-[0.3em] text-barbaro-accent mb-4">{t('experiences.badge')}</h2>
            <h3 className="text-5xl font-serif mb-10 text-barbaro-wood">{t('experiences.title').split(' ').map((w, i) => i === 2 ? <span key={i} className="italic">{w} </span> : w + ' ')}</h3>
            
            <div className="space-y-8">
              {[
                { icon: Palette, key: 'art' },
                { icon: Music, key: 'music' },
                { icon: Trophy, key: 'truco' },
                { icon: Calendar, key: 'events' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 group"
                >
                  <div className="bg-barbaro-cream p-4 rounded-full group-hover:bg-barbaro-gold transition-colors duration-300 h-fit">
                    <item.icon className="text-barbaro-gold group-hover:text-barbaro-wood" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-barbaro-wood mb-1">{t(`experiences.list.${item.key}.title`)}</h4>
                    <p className="text-barbaro-wood/60 text-sm font-light">{t(`experiences.list.${item.key}.desc`)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reservations Section */}
      <section id="reservas" className="py-24 bg-barbaro-cream relative">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-sm font-display uppercase tracking-[0.3em] text-barbaro-gold mb-4">{t('reservations.badge')}</h2>
          <h3 className="text-5xl font-serif mb-12 text-barbaro-wood">{t('reservations.title')}</h3>
          
          <form className="bg-barbaro-surface p-8 md:p-12 shadow-2xl rounded-sm text-left grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleReservationSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-display uppercase tracking-widest text-barbaro-wood/50">{t('reservations.form.name')}</label>
              <input 
                type="text" 
                required
                className="w-full border-b border-barbaro-gold/30 py-2 focus:border-barbaro-gold outline-none font-light" 
                placeholder="Juan Perez" 
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-display uppercase tracking-widest text-barbaro-wood/50">{t('reservations.form.email')}</label>
              <input 
                type="email" 
                required
                className="w-full border-b border-barbaro-gold/30 py-2 focus:border-barbaro-gold outline-none font-light" 
                placeholder="juan@ejemplo.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-display uppercase tracking-widest text-barbaro-wood/50">{t('reservations.form.date')}</label>
              <input 
                type="date" 
                required
                className="w-full border-b border-barbaro-gold/30 py-2 focus:border-barbaro-gold outline-none font-light uppercase text-sm bg-transparent" 
                value={formData.fecha}
                onChange={(e) => setFormData({...formData, fecha: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-display uppercase tracking-widest text-barbaro-wood/50">{t('reservations.form.time')}</label>
              <select 
                className="w-full border-b border-barbaro-gold/30 py-2 focus:border-barbaro-gold outline-none font-light bg-transparent"
                value={formData.hora}
                onChange={(e) => setFormData({...formData, hora: e.target.value})}
              >
                <option value="12:00 (Almuerzo)">12:00 (Almuerzo)</option>
                <option value="13:30 (Almuerzo)">13:30 (Almuerzo)</option>
                <option value="20:00 (Cena)">20:00 (Cena)</option>
                <option value="21:30 (Cena)">21:30 (Cena)</option>
                <option value="22:30 (Cena)">22:30 (Cena)</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-display uppercase tracking-widest text-barbaro-wood/50">{t('reservations.form.message')}</label>
              <textarea 
                className="w-full border-b border-barbaro-gold/30 py-2 focus:border-barbaro-gold outline-none font-light resize-none" 
                rows={3}
                value={formData.mensaje}
                onChange={(e) => setFormData({...formData, mensaje: e.target.value})}
              ></textarea>
            </div>
            
            {submitStatus === 'success' && (
              <div className="md:col-span-2 bg-green-900/20 border border-green-500/50 text-green-500 p-4 rounded-sm text-center">
                ¡Reserva enviada con éxito! Te contactaremos pronto.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="md:col-span-2 bg-red-900/20 border border-red-500/50 text-red-500 p-4 rounded-sm text-center">
                Hubo un error al enviar la reserva. Por favor intenta nuevamente.
              </div>
            )}

            <div className="md:col-span-2 pt-6">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-barbaro-wood text-barbaro-cream py-4 font-display font-medium uppercase tracking-[0.2em] hover:bg-barbaro-gold hover:text-barbaro-wood transition-all duration-500 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : t('reservations.form.submit')}
              </button>
              <p className="text-[10px] text-center mt-4 text-barbaro-wood/40 uppercase tracking-widest">{t('reservations.form.notice')}</p>
            </div>
          </form>
        </div>
      </section>

      {/* Location Section */}
      <section id="ubicacion" className="py-24 bg-barbaro-wood text-barbaro-cream overflow-hidden transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-display uppercase tracking-[0.3em] text-barbaro-gold mb-4">{t('location.badge')}</h2>
              <h3 className="text-5xl font-serif mb-10 italic">{t('location.title')}</h3>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-6 items-center">
                  <div className="text-barbaro-gold shrink-0"><MapPin size={32} /></div>
                  <address className="not-italic text-xl font-light leading-relaxed whitespace-pre-line">
                    {t('location.address')}
                  </address>
                </div>
                <div className="flex gap-6 items-center">
                  <div className="text-barbaro-gold shrink-0"><Clock size={32} /></div>
                  <div className="font-light">
                    {t('location.hours')}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="flex gap-6 items-center text-white hover:text-barbaro-gold transition-colors">
                    <div className="shrink-0 text-barbaro-gold"><MessageCircle size={32} /></div>
                    <div className="text-xl font-light font-display">{t('location.whatsapp')}</div>
                  </a>
                </div>
              </div>

              <a 
                href="https://www.google.com/maps/place/Tres+Sargentos+415,+C1054ABC+Cdad.+Autónoma+de+Buenos+Aires" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-barbaro-cream text-barbaro-wood px-10 py-5 font-display font-bold uppercase tracking-widest hover:bg-barbaro-gold hover:text-barbaro-wood transition-all"
              >
                {t('location.openMaps')} <ChevronRight size={18} />
              </a>
            </div>

            <div className="relative group">
              <div className="aspect-square bg-barbaro-cream/10 rounded-sm overflow-hidden relative border border-barbaro-gold/20 shadow-2xl flex items-center justify-center">
                  <img 
                    src={IMAGES.location_photo} 
                    alt="Mapa de ubicación Barbaro Bar" 
                    className="w-full h-full object-cover object-center transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 bg-barbaro-accent rounded-full animate-ping opacity-30"></div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a110b] text-barbaro-cream py-20 px-6 border-t border-barbaro-gold/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          <div>
            <div className="font-serif text-3xl font-bold tracking-tighter mb-4">
              <span className="text-barbaro-gold uppercase font-serif">BARBARO</span>
            </div>
            <p className="text-barbaro-cream/40 text-sm max-w-xs leading-relaxed italic">
              {t('footer.description')}
            </p>
          </div>

          <div className="flex gap-8">
            <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-barbaro-gold transition-colors" title="WhatsApp">
              <MessageCircle size={28} />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-barbaro-gold transition-colors" title="Instagram">
              <Instagram size={28} />
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-barbaro-gold transition-colors" title="Facebook">
              <Facebook size={28} />
            </a>
          </div>

          <div className="text-right">
            <p className="text-xs font-display uppercase tracking-widest text-barbaro-cream/40 mb-2 text-center md:text-right">{t('footer.design')}</p>
            <p className="text-sm font-light">{t('footer.rights')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

