import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'pt';

interface Translations {
  [key: string]: {
    en: string;
    pt: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', pt: 'Início' },
  'nav.events': { en: 'Events', pt: 'Eventos' },
  'nav.map': { en: 'Global Map', pt: 'Mapa Global' },
  'nav.about': { en: 'About', pt: 'Sobre' },
  
  // Hero
  'hero.title': { en: 'Global Innovation Events Hub', pt: 'Central Global de Eventos de Inovação' },
  'hero.subtitle': { en: '2026', pt: '2026' },
  'hero.description': { 
    en: 'Your curated gateway to the world\'s most impactful innovation events. Discover where technology, business, and ecosystems converge.', 
    pt: 'Sua porta de entrada curada para os eventos de inovação mais impactantes do mundo. Descubra onde tecnologia, negócios e ecossistemas convergem.' 
  },
  'hero.cta': { en: 'Explore Events', pt: 'Explorar Eventos' },
  'hero.stats.events': { en: 'Global Events', pt: 'Eventos Globais' },
  'hero.stats.countries': { en: 'Countries', pt: 'Países' },
  'hero.stats.domains': { en: 'Tech Domains', pt: 'Domínios Tech' },
  
  // Filters
  'filter.title': { en: 'Find Your Event', pt: 'Encontre Seu Evento' },
  'filter.search': { en: 'Search events...', pt: 'Buscar eventos...' },
  'filter.domain': { en: 'Technology Domain', pt: 'Domínio Tecnológico' },
  'filter.geography': { en: 'Geography', pt: 'Geografia' },
  'filter.time': { en: 'Time Period', pt: 'Período' },
  'filter.objective': { en: 'Your Objective', pt: 'Seu Objetivo' },
  'filter.size': { en: 'Event Size', pt: 'Tamanho do Evento' },
  'filter.audience': { en: 'Audience Profile', pt: 'Perfil do Público' },
  'filter.modality': { en: 'Modality', pt: 'Modalidade' },
  'filter.clear': { en: 'Clear Filters', pt: 'Limpar Filtros' },
  'filter.results': { en: 'events found', pt: 'eventos encontrados' },
  
  // Domains
  'domain.tech': { en: 'Technology & Intelligence', pt: 'Tecnologia & Inteligência' },
  'domain.business': { en: 'Digital Business & Platforms', pt: 'Negócios Digitais & Plataformas' },
  'domain.security': { en: 'Trust, Security & Infrastructure', pt: 'Segurança & Infraestrutura' },
  'domain.ecosystems': { en: 'Ecosystems, Venture & Innovation', pt: 'Ecossistemas, Venture & Inovação' },
  'domain.sustainability': { en: 'Sustainability & Society', pt: 'Sustentabilidade & Sociedade' },
  
  // Time
  'time.next30': { en: 'Next 30 Days', pt: 'Próximos 30 Dias' },
  'time.next90': { en: 'Next 90 Days', pt: 'Próximos 90 Dias' },
  'time.thisYear': { en: 'This Year', pt: 'Este Ano' },
  'time.q1': { en: 'Q1 (Jan-Mar)', pt: 'Q1 (Jan-Mar)' },
  'time.q2': { en: 'Q2 (Apr-Jun)', pt: 'Q2 (Abr-Jun)' },
  'time.q3': { en: 'Q3 (Jul-Sep)', pt: 'Q3 (Jul-Set)' },
  'time.q4': { en: 'Q4 (Oct-Dec)', pt: 'Q4 (Out-Dez)' },
  
  // Objectives
  'obj.learn': { en: 'Learn & Trends', pt: 'Aprender & Tendências' },
  'obj.network': { en: 'Network & Deals', pt: 'Networking & Negócios' },
  'obj.build': { en: 'Build & Scale', pt: 'Construir & Escalar' },
  'obj.experiment': { en: 'Experiment & Innovation', pt: 'Experimentar & Inovar' },
  
  // Event Card
  'event.visitSite': { en: 'Visit Website', pt: 'Visitar Site' },
  'event.details': { en: 'View Details', pt: 'Ver Detalhes' },
  'event.inPerson': { en: 'In-Person', pt: 'Presencial' },
  'event.hybrid': { en: 'Hybrid', pt: 'Híbrido' },
  'event.virtual': { en: 'Virtual', pt: 'Virtual' },
  
  // Map
  'map.title': { en: 'Global Innovation Map', pt: 'Mapa Global de Inovação' },
  'map.explore': { en: 'Explore events by region', pt: 'Explore eventos por região' },
  
  // Footer
  'footer.tagline': { en: 'From Brazil, looking forward — always.', pt: 'Do Brasil, olhando para frente — sempre.' },
  'footer.curator': { en: 'Curator & Facilitator', pt: 'Curador & Facilitador' },
  'footer.rights': { en: 'All rights reserved', pt: 'Todos os direitos reservados' },
  'footer.mission': { 
    en: 'Innovation should be accessible, connected and global.', 
    pt: 'Inovação deve ser acessível, conectada e global.' 
  },
  
  // Months
  'month.jan': { en: 'January', pt: 'Janeiro' },
  'month.feb': { en: 'February', pt: 'Fevereiro' },
  'month.mar': { en: 'March', pt: 'Março' },
  'month.apr': { en: 'April', pt: 'Abril' },
  'month.may': { en: 'May', pt: 'Maio' },
  'month.jun': { en: 'June', pt: 'Junho' },
  'month.jul': { en: 'July', pt: 'Julho' },
  'month.aug': { en: 'August', pt: 'Agosto' },
  'month.sep': { en: 'September', pt: 'Setembro' },
  'month.oct': { en: 'October', pt: 'Outubro' },
  'month.nov': { en: 'November', pt: 'Novembro' },
  'month.dec': { en: 'December', pt: 'Dezembro' },
  
  // Continents
  'continent.namerica': { en: 'North America', pt: 'América do Norte' },
  'continent.samerica': { en: 'South America', pt: 'América do Sul' },
  'continent.europe': { en: 'Europe', pt: 'Europa' },
  'continent.asia': { en: 'Asia', pt: 'Ásia' },
  'continent.meast': { en: 'Middle East', pt: 'Oriente Médio' },
  'continent.africa': { en: 'Africa', pt: 'África' },
  'continent.oceania': { en: 'Oceania', pt: 'Oceania' },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation['en'] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
