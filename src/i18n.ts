import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  es: {
    translation: {
      nav: {
        history: 'Historia',
        menu: 'Menú',
        events: 'Eventos & Arte',
        reservations: 'Reservas',
        location: 'Ubicación'
      },
      hero: {
        since: 'Desde 1969 • Buenos Aires',
        title: 'Barbaro Bar',
        subtitle: 'Primer pub, bar artístico y notable de la ciudad. Un refugio de bohemia, arte y cultura que desafía el tiempo.',
        book: 'Reservar Mesa',
        seeMenu: 'Ver Menú'
      },
      history: {
        badge: 'Un Lugar Notable',
        title: 'Donde el arte cobró vida',
        p1: 'Inaugurado en 1969 por Luis Felipe Noé, Barbaro nació como un espacio donde la vanguardia artística y la vida cotidiana se encontraban. Los techos intervenidos y las obras de arte en cada rincón cuentan la historia de una Buenos Aires vibrante.',
        p2: 'Hoy, conservamos esa esencia: somos hogar de exposiciones artísticas, torneos de truco, shows en vivo y los mejores encuentros bajo la luz de nuestras emblemáticas lámparas Tiffany.',
        foundation: 'Fundación',
        notable: 'Bar Notable'
      },
      menuSection: {
        badge: 'Nuestra Propuesta',
        title: 'Sabores Auténticos',
        desc: 'Desde menús ejecutivos que marcaron época hasta nuestra coctelería clásica y renovada.',
        items: {
          kitchen: {
            title: 'Cocina de Bodegón',
            desc: 'Platos tradicionales elaborados con pasión: desde nuestra famosa empanada hasta milanesas legendarias.'
          },
          cocktails: {
            title: 'Coctelería & Happy Hour',
            desc: 'Tragos clásicos bajo la luz de las Tiffany. El refugio perfecto de 18 a 20hs.'
          },
          executive: {
            title: 'Menús Ejecutivos',
            desc: 'La opción ideal para el mediodía en el microcentro, con el sello distintivo de Barbaro.'
          }
        },
        viewMore: 'Ver Carta'
      },

      experiences: {
        badge: 'Experiencias Barbaro',
        title: 'Arte, Música y Encuentros',
        notableBar: 'Bar Notable de la Ciudad',
        list: {
          art: { title: 'Exposiciones de Arte', desc: 'Rotamos muestras de artistas locales en nuestro salón principal.' },
          music: { title: 'Shows en Vivo', desc: 'Jazz, tango y música acústica para ambientar tus noches.' },
          truco: { title: 'Torneos de Truco', desc: 'Manteniendo vivas las tradiciones más nuestras en cada partida.' },
          events: { title: 'Eventos Privados', desc: 'Celebraciones artísticas y corporativas con un toque único.' }
        }
      },
      reservations: {
        badge: 'Asegurá tu lugar',
        title: 'Reservar Mesa',
        form: {
          name: 'Nombre',
          email: 'Email',
          date: 'Fecha',
          time: 'Hora',
          message: 'Mensaje Especial / Ocasión',
          submit: 'Confirmar Solicitud',
          notice: 'Sujeto a disponibilidad del salón principal'
        }
      },
      location: {
        badge: 'Visitános',
        title: 'El corazón del Microcentro',
        address: 'Tres Sargentos 415, C1054ABC\nCdad. Autónoma de Buenos Aires',
        hours: 'Lunes 10 a 18 - Martes a sabados de 10 a 00',
        phone: '011 4311-6856',
        whatsapp: '11-5097-7222',
        openMaps: 'Abrir en Google Maps'
      },
      footer: {
        description: 'Patrimonio cultural y artístico de Buenos Aires. Primer pub de la ciudad, desde 1969.',
        design: 'Diseño Histórico',
        rights: '© 2026 Barbaro Bar. Todos los derechos reservados.'
      }
    }
  },
  en: {
    translation: {
      nav: {
        history: 'History',
        menu: 'Menu',
        events: 'Events & Art',
        reservations: 'Reservations',
        location: 'Location'
      },
      hero: {
        since: 'Since 1969 • Buenos Aires',
        title: 'Barbaro Bar',
        subtitle: 'The city\'s first pub, artistic and notable bar. A refuge for bohemia, art, and culture that defies time.',
        book: 'Book a Table',
        seeMenu: 'View Menu'
      },
      history: {
        badge: 'A Notable Place',
        title: 'Where art came to life',
        p1: 'Opened in 1969 by Luis Felipe Noé, Barbaro was born as a space where artistic vanguard and daily life met. The artistic ceilings and artworks in every corner tell the story of a vibrant Buenos Aires.',
        p2: 'Today, we preserve that essence: we are home to art exhibitions, card games (truco), live shows, and the best gatherings under the light of our emblematic Tiffany lamps.',
        foundation: 'Foundation',
        notable: 'Notable Bar'
      },
      menuSection: {
        badge: 'Our Proposal',
        title: 'Authentic Flavors',
        desc: 'From epoch-marking executive menus to our classic and renovated cocktails.',
        items: {
          kitchen: {
            title: 'Traditional Kitchen',
            desc: 'Traditional dishes crafted with passion: from our famous empanadas to legendary milanesas.'
          },
          cocktails: {
            title: 'Cocktails & Happy Hour',
            desc: 'Classic drinks under the Tiffany lamps. The perfect refuge from 6 PM to 8 PM.'
          },
          executive: {
            title: 'Executive Menus',
            desc: 'The ideal choice for lunch in the city center, with Barbaro\'s distinctive seal.'
          }
        },
        viewMore: 'View Menu'
      },

      experiences: {
        badge: 'Barbaro Experiences',
        title: 'Art, Music & Gatherings',
        notableBar: 'Notable Bar of the City',
        list: {
          art: { title: 'Art Exhibitions', desc: 'We rotate exhibitions by local artists in our main hall.' },
          music: { title: 'Live Shows', desc: 'Jazz, tango, and acoustic music to set the mood for your nights.' },
          truco: { title: 'Truco Tournaments', desc: 'Keeping our most deeply-rooted traditions alive in every game.' },
          events: { title: 'Private Events', desc: 'Artistic and corporate celebrations with a unique touch.' }
        }
      },
      reservations: {
        badge: 'Secure your spot',
        title: 'Book a Table',
        form: {
          name: 'Name',
          email: 'Email',
          date: 'Date',
          time: 'Time',
          message: 'Special Message / Occasion',
          submit: 'Confirm Request',
          notice: 'Subject to main hall availability'
        }
      },
      location: {
        badge: 'Visit Us',
        title: 'The Heart of Downtown',
        address: 'Tres Sargentos 415, C1054ABC\nBuenos Aires City',
        hours: 'Monday 10 AM to 6 PM - Tuesday to Saturday 10 AM to 12 AM',
        phone: '011 4311-6856',
        whatsapp: '11-5097-7222',
        openMaps: 'Open in Google Maps'
      },
      footer: {
        description: 'Cultural and artistic heritage of Buenos Aires. The city\'s first pub, since 1969.',
        design: 'Historical Design',
        rights: '© 2026 Barbaro Bar. All rights reserved.'
      }
    }
  },
  pt: {
    translation: {
      nav: {
        history: 'História',
        menu: 'Menu',
        events: 'Eventos & Arte',
        reservations: 'Reservas',
        location: 'Localização'
      },
      hero: {
        since: 'Desde 1969 • Buenos Aires',
        title: 'Barbaro Bar',
        subtitle: 'Primeiro pub, bar artístico e notável da cidade. Um refúgio de boêmia, arte e cultura que desafia o tempo.',
        book: 'Reservar Mesa',
        seeMenu: 'Ver Menu'
      },
      history: {
        badge: 'Um Lugar Notável',
        title: 'Onde a arte ganhou vida',
        p1: 'Inaugurado em 1969 por Luis Felipe Noé, o Barbaro nasceu como um espaço onde a vanguarda artística e a vida cotidiana se encontravam. Os tetos pintados e as obras de arte em cada canto contam a história de uma Buenos Aires vibrante.',
        p2: 'Hoje, preservamos essa essência: somos casa de exposições artísticas, torneios de truco, shows ao vivo e os melhores encontros sob a luz das nossas emblemáticas luminárias Tiffany.',
        foundation: 'Fundação',
        notable: 'Bar Notável'
      },
      menuSection: {
        badge: 'Nossa Proposta',
        title: 'Sabores Autênticos',
        desc: 'De menus executivos que marcaram época até nossa coquetelaria clássica e renovada.',
        items: {
          kitchen: {
            title: 'Cozinha de Botequim',
            desc: 'Pratos tradicionais feitos com paixão: das nossas famosas empanadas às lendárias milanesas.'
          },
          cocktails: {
            title: 'Coquetelaria & Happy Hour',
            desc: 'Drinks clássicos sob as luzes Tiffany. O refúgio perfeito das 18h às 20h.'
          },
          executive: {
            title: 'Menus Executivos',
            desc: 'A opção ideal para o almoço no centro, com o selo distintivo do Barbaro.'
          }
        },
        viewMore: 'Ver Menu'
      },

      experiences: {
        badge: 'Experiências Barbaro',
        title: 'Arte, Música e Encontros',
        notableBar: 'Bar Notável da Cidade',
        list: {
          art: { title: 'Exposições de Arte', desc: 'Alternamos mostras de artistas locais em nosso salão principal.' },
          music: { title: 'Shows ao Vivo', desc: 'Jazz, tango e música acústica para ambientar suas noites.' },
          truco: { title: 'Torneios de Truco', desc: 'Mantendo vivas as nossas tradições mais profundas em cada partida.' },
          events: { title: 'Eventos Privados', desc: 'Celebrações artísticas e corporativas com um toque único.' }
        }
      },
      reservations: {
        badge: 'Garanta seu lugar',
        title: 'Reservar Mesa',
        form: {
          name: 'Nome',
          email: 'E-mail',
          date: 'Data',
          time: 'Hora',
          message: 'Mensagem Especial / Ocasião',
          submit: 'Confirmar Solicitação',
          notice: 'Sujeito à disponibilidade do salão principal'
        }
      },
      location: {
        badge: 'Visite-nos',
        title: 'O Coração do Microcentro',
        address: 'Tres Sargentos 415, C1054ABC\nCdad. Autónoma de Buenos Aires',
        hours: 'Segunda 10h às 18h - Terça a Sábado das 10h à 00h',
        phone: '011 4311-6856',
        whatsapp: '11-5097-7222',
        openMaps: 'Abrir no Google Maps'
      },
      footer: {
        description: 'Patrimônio cultural e artístico de Buenos Aires. Primeiro pub da cidade, desde 1969.',
        design: 'Design Histórico',
        rights: '© 2026 Barbaro Bar. Todos os direitos reservados.'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
