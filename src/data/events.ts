export interface InnovationEvent {
  id: string;
  name: string;
  month: string;
  date: string;
  location: string;
  city: string;
  country: string;
  countryCode: string;
  continent: string;
  domain: string;
  ecosystemVision: string;
  strategicValue: string;
  officialLink: string;
  modality: 'in-person' | 'hybrid' | 'virtual';
  size: 'mega' | 'regional' | 'niche';
  audienceProfile: string[];
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  strategicDomain: string;
  userObjective: string[];
}

// Country to continent mapping
const countryToContinent: Record<string, string> = {
  'USA': 'North America',
  'Canada': 'North America',
  'Brazil': 'South America',
  'Spain': 'Europe',
  'Germany': 'Europe',
  'UK': 'Europe',
  'France': 'Europe',
  'Portugal': 'Europe',
  'Netherlands': 'Europe',
  'Ireland': 'Europe',
  'Finland': 'Europe',
  'Switzerland': 'Europe',
  'Italy': 'Europe',
  'Qatar': 'Middle East',
  'UAE': 'Middle East',
  'Saudi Arabia': 'Middle East',
  'Japan': 'Asia',
  'China': 'Asia',
  'Taiwan': 'Asia',
  'Singapore': 'Asia',
  'Malaysia': 'Asia',
  'South Korea': 'Asia',
};

// Country to code mapping
const countryToCode: Record<string, string> = {
  'USA': 'US',
  'Brazil': 'BR',
  'Spain': 'ES',
  'Germany': 'DE',
  'UK': 'GB',
  'France': 'FR',
  'Portugal': 'PT',
  'Netherlands': 'NL',
  'Ireland': 'IE',
  'Finland': 'FI',
  'Switzerland': 'CH',
  'Italy': 'IT',
  'Qatar': 'QA',
  'UAE': 'AE',
  'Saudi Arabia': 'SA',
  'Japan': 'JP',
  'China': 'CN',
  'Taiwan': 'TW',
  'Singapore': 'SG',
  'Malaysia': 'MY',
  'South Korea': 'KR',
  'Canada': 'CA',
};

// Domain classification based on Technological Domain
const domainClassification: Record<string, string> = {
  'Future Tech & Hardware': 'Technology & Intelligence',
  'Emerging Ecosystems': 'Ecosystems & Venture',
  'Creativity & Generative AI': 'Technology & Intelligence',
  'Connectivity & Telecom 5.0': 'Technology & Intelligence',
  'Deep Tech & Bio-Innovation': 'Technology & Intelligence',
  'Cultural Trends & Business': 'Digital Business & Platforms',
  'Data Intelligence & GPU': 'Technology & Intelligence',
  'Global Industrial Strategy': 'Digital Business & Platforms',
  'Cybersecurity & Trust': 'Trust & Security',
  'AI for Business': 'Technology & Intelligence',
  'Cyber Resilience': 'Trust & Security',
  'Venture Capital & Startups': 'Ecosystems & Venture',
  'Business Intelligence & Trends': 'Digital Business & Platforms',
  'Cross-Border Innovation': 'Ecosystems & Venture',
  'Digital Transformation MEA': 'Digital Business & Platforms',
  'Digital Sovereignty': 'Trust & Security',
  'Fintech & Regulation': 'Digital Business & Platforms',
  'Smart Industry & Automation': 'Technology & Intelligence',
  'Digital Commerce': 'Digital Business & Platforms',
  'Social Impact & HealthTech': 'Sustainability & Society',
  'Global Governance & Leadership': 'Ecosystems & Venture',
  'Experience Excellence': 'Digital Business & Platforms',
  'Cloud & GenAI Infrastructure': 'Technology & Intelligence',
  'Geopolitics of Innovation': 'Ecosystems & Venture',
  'Venturing & Growth': 'Ecosystems & Venture',
  'AgroTech': 'Sustainability & Society',
  'EdTech & Human Capital': 'Sustainability & Society',
  'Regional Ecosystems': 'Ecosystems & Venture',
  'Global Ecosystems': 'Ecosystems & Venture',
  'Diversity & Talent Strategy': 'Sustainability & Society',
  'SaaS Business & B2B AI': 'Digital Business & Platforms',
  'AI-First Business Strategy': 'Technology & Intelligence',
  'Science & Entrepreneurship': 'Ecosystems & Venture',
  'Creative Economy': 'Digital Business & Platforms',
  'Sustainability & ESG': 'Sustainability & Society',
  'Tech Sovereignty & Hardware': 'Technology & Intelligence',
  'Fintech & Digital Banking': 'Digital Business & Platforms',
  'Ecosystem Vitality': 'Ecosystems & Venture',
  'Open Innovation & Venturing': 'Ecosystems & Venture',
  'Deep Tech & Life Sciences': 'Technology & Intelligence',
  'Applied Artificial Intelligence': 'Technology & Intelligence',
  'Emerging Global Leadership': 'Ecosystems & Venture',
  'Ecosystems & Impact': 'Ecosystems & Venture',
  'Business Transformation': 'Digital Business & Platforms',
  'Science-as-a-Business': 'Technology & Intelligence',
  'Future of Work': 'Sustainability & Society',
  'Cloud & CRM Intelligent': 'Technology & Intelligence',
  'Executive Strategy & CIOs': 'Digital Business & Platforms',
  'Capital Markets & Invest.': 'Ecosystems & Venture',
  'Cloud & Data Management': 'Technology & Intelligence',
  'Sustainability & GovTech': 'Sustainability & Society',
  'Geopolitics & Supply Chain': 'Digital Business & Platforms',
  'Smart City & IoT': 'Sustainability & Society',
  'Smart Energy & Infrastructure': 'Sustainability & Society',
  'Skills of the Future': 'Sustainability & Society',
  'Digital Experience': 'Digital Business & Platforms',
  'Capgemini Strategic Hub': 'Digital Business & Platforms',
};

function getMonthNumber(monthAbbr: string): number {
  const months: Record<string, number> = {
    'Jan': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'May': 5, 'Jun': 6,
    'Jul': 7, 'Aug': 8, 'Sep': 9, 'Oct': 10, 'Nov': 11, 'Dec': 12
  };
  return months[monthAbbr] || 1;
}

function getQuarter(month: string): 'Q1' | 'Q2' | 'Q3' | 'Q4' {
  const monthNum = getMonthNumber(month);
  if (monthNum <= 3) return 'Q1';
  if (monthNum <= 6) return 'Q2';
  if (monthNum <= 9) return 'Q3';
  return 'Q4';
}

function extractCountry(location: string): string {
  const parts = location.split(',').map(p => p.trim());
  const lastPart = parts[parts.length - 1];
  return lastPart || 'Unknown';
}

function extractCity(location: string): string {
  const parts = location.split(',').map(p => p.trim());
  return parts[0] || 'Unknown';
}

function determineSize(name: string, strategicValue: string): 'mega' | 'regional' | 'niche' {
  const megaKeywords = ['world', 'global', 'international', 'largest', 'premier', 'major'];
  const combined = (name + ' ' + strategicValue).toLowerCase();
  if (megaKeywords.some(k => combined.includes(k))) return 'mega';
  if (combined.includes('regional') || combined.includes('local')) return 'regional';
  return 'niche';
}

function determineAudience(domain: string, strategicValue: string): string[] {
  const audiences: string[] = [];
  const combined = (domain + ' ' + strategicValue).toLowerCase();
  
  if (combined.includes('executive') || combined.includes('cio') || combined.includes('leadership')) audiences.push('Executives');
  if (combined.includes('founder') || combined.includes('startup')) audiences.push('Founders');
  if (combined.includes('developer') || combined.includes('engineer') || combined.includes('technical')) audiences.push('Developers');
  if (combined.includes('investor') || combined.includes('vc') || combined.includes('capital')) audiences.push('Investors');
  if (combined.includes('marketing') || combined.includes('sales') || combined.includes('commerce')) audiences.push('Marketing/Sales');
  if (combined.includes('product') || combined.includes('design') || combined.includes('experience')) audiences.push('Product/Design');
  
  if (audiences.length === 0) audiences.push('General');
  return audiences;
}

function determineObjectives(domain: string, strategicValue: string): string[] {
  const objectives: string[] = [];
  const combined = (domain + ' ' + strategicValue).toLowerCase();
  
  if (combined.includes('trend') || combined.includes('future') || combined.includes('emerging') || combined.includes('intelligence')) {
    objectives.push('Learn & Trends');
  }
  if (combined.includes('network') || combined.includes('connect') || combined.includes('investor') || combined.includes('partnership')) {
    objectives.push('Network & Deals');
  }
  if (combined.includes('growth') || combined.includes('scale') || combined.includes('strategy') || combined.includes('product')) {
    objectives.push('Build & Scale');
  }
  if (combined.includes('innovation') || combined.includes('lab') || combined.includes('research') || combined.includes('experiment')) {
    objectives.push('Experiment & Innovation');
  }
  
  if (objectives.length === 0) objectives.push('Learn & Trends');
  return objectives;
}

// Raw event data from Excel
const rawEvents = [
  { month: 'Jan', name: 'CES', date: '6 a 9', location: 'Las Vegas, NV, USA', domain: 'Future Tech & Hardware', ecosystemVision: "The world's largest consumer electronics, AI, and autonomous vehicle event.", strategicValue: 'Global showcase for electronics and autonomous AI; essential for hardware trends.', link: 'https://www.ces.tech' },
  { month: 'Jan', name: 'Brazilian Day (NRF Big Show 26)', date: '08, 11 - 13', location: 'New York, NY, USA', domain: 'Capgemini Strategic Hub', ecosystemVision: 'Strategic actions led by Capgemini Brazil at NRF.', strategicValue: 'Exclusive Capgemini Brazil initiative; elite networking for the retail sector.', link: 'https://nrfbigshow.nrf.com/' },
  { month: 'Feb', name: 'Web Summit Qatar', date: '1 a 4', location: 'Doha, Qatar', domain: 'Emerging Ecosystems', ecosystemVision: 'Brand expansion into the Arabian tech ecosystem.', strategicValue: 'Strategic Web Summit expansion into the promising Arabian tech market.', link: 'https://qatar.websummit.com/' },
  { month: 'Feb', name: 'WAIFF Brasil World AI Film Festival', date: '27 a 28', location: 'São Paulo, SP, Brazil', domain: 'Creativity & Generative AI', ecosystemVision: 'World AI Film Festival: convergence of AI and audiovisual.', strategicValue: 'The intersection of artificial intelligence and the audiovisual industry.', link: 'https://worldaifilmfestival.com/waiff-sao-paulo-pt-2/' },
  { month: 'Mar', name: 'MWC Barcelona', date: '2 a 5', location: 'Barcelona, Spain', domain: 'Connectivity & Telecom 5.0', ecosystemVision: 'Focus on mobile connectivity, 5G, AI, and cybersecurity.', strategicValue: 'Global reference for 5G, mobile connectivity, and the future of networks.', link: 'https://www.mwcbarcelona.com' },
  { month: 'Mar', name: 'TechConnect World', date: '10 a 12', location: 'Raleigh, NC, USA', domain: 'Deep Tech & Bio-Innovation', ecosystemVision: 'Commercialization of AI, biotech, and advanced materials.', strategicValue: 'Bringing advanced AI, biotech, and materials to market.', link: 'https://www.techconnectworld.com/World2026/' },
  { month: 'Mar', name: 'SXSW', date: '12 a 18', location: 'Austin, TX, USA', domain: 'Cultural Trends & Business', ecosystemVision: 'Global festival for tech, culture, business, and creativity.', strategicValue: 'A global festival setting the pace for culture, innovation, and creativity.', link: 'https://sxsw.com/badges/' },
  { month: 'Mar', name: 'NVIDIA GTC', date: '16 a 19', location: 'San Jose, CA, USA', domain: 'Data Intelligence & GPU', ecosystemVision: 'Leading conference for generative AI and accelerated computing.', strategicValue: 'Vital for Sogeti: The epicenter of the accelerated computing revolution.', link: 'https://www.nvidia.com/gtc/' },
  { month: 'Mar', name: 'Industry Strategy Meeting', date: '16 a 17', location: 'Munich, Germany', domain: 'Global Industrial Strategy', ecosystemVision: 'WEF meeting to align high-level industrial strategies.', strategicValue: 'Strategic alignment for global industrial and technological leadership.', link: 'https://www.weforum.org/meetings/' },
  { month: 'Mar', name: 'Febraban SEC', date: '18 e 19', location: 'São Paulo, SP, Brazil', domain: 'Cybersecurity & Trust', ecosystemVision: 'Fraud prevention and digital security congress for the financial sector.', strategicValue: 'Critical for data governance and financial security in Latin America.', link: 'https://febrabantech.febraban.org.br/febrabansec' },
  { month: 'Mar', name: 'IA Network Summit', date: '20', location: 'São Paulo, SP, Brazil', domain: 'AI for Business', ecosystemVision: 'Summit focused on practical applications of artificial intelligence.', strategicValue: 'Hands-on focus for implementing AI in corporate processes.', link: 'https://www.even3.com.br/ia-network-summit-652537/' },
  { month: 'Mar', name: 'RSA Conference', date: '23 a 26', location: 'San Francisco, CA, USA', domain: 'Cyber Resilience', ecosystemVision: 'The most influential event in cybersecurity and digital defense.', strategicValue: "The world's top forum for cyber defense and digital security.", link: 'https://www.rsaconference.com/usa' },
  { month: 'Mar', name: 'South Summit', date: '25 a 27', location: 'Porto Alegre, RS, Brazil', domain: 'Venture Capital & Startups', ecosystemVision: 'Connects startups, investors, and major corporations.', strategicValue: 'A hub for investors and startups in the South American ecosystem.', link: 'https://www.southsummit.io/e/brazil/pt' },
  { month: 'Mar', name: 'Future Festival', date: '25', location: 'Atlanta, GA, USA', domain: 'Business Intelligence & Trends', ecosystemVision: 'Innovation and megatrends workshops.', strategicValue: 'Practical workshops focused on business future-proofing.', link: 'https://www.futurefestival.com/atlanta' },
  { month: 'Apr', name: 'Brazil at Silicon Valley', date: '6 a 8', location: 'Sunnyvale, CA, USA', domain: 'Cross-Border Innovation', ecosystemVision: 'Connects Brazilian leadership with the Silicon Valley ecosystem.', strategicValue: 'Linking Brazilian leaders to disruptive tech in the Valley.', link: 'https://www.brazilatsiliconvalley.com' },
  { month: 'Apr', name: 'AI Festival Dubai', date: '7 a 8', location: 'Dubai, UAE', domain: 'Digital Transformation MEA', ecosystemVision: 'Futuristic tech hub and AI applications in the Middle East.', strategicValue: 'Key AI application event for the MEA (Middle East/Africa) region.', link: 'https://dubaiaifestival.com/' },
  { month: 'Apr', name: 'LEAP', date: '13 a 16', location: 'Riyadh, Saudi Arabia', domain: 'Digital Sovereignty', ecosystemVision: 'Known as "Digital Davos," focusing on futuristic technologies.', strategicValue: 'Focus on massive investments in cutting-edge technology.', link: 'https://www.onegiantleap.com' },
  { month: 'Apr', name: 'Future Festival', date: '15', location: 'Chicago, IL, USA', domain: 'Business Intelligence & Trends', ecosystemVision: 'Innovation and megatrends workshops.', strategicValue: 'Tactical innovation and consumer insights for the US market.', link: 'https://www.futurefestival.com/chicago' },
  { month: 'Apr', name: 'Fintouch Brasília', date: '15', location: 'São Paulo, SP, Brazil', domain: 'Fintech & Regulation', ecosystemVision: 'Discussion on fintech innovation and regulation.', strategicValue: 'Strategic discussion on the financial regulatory environment.', link: 'https://www.sympla.com.br/evento/fintouch-26-edicao-brasilia-df/3249383' },
  { month: 'Apr', name: 'AI EXPO TOKYO (Spring)', date: '15 a 17', location: 'Tokyo, Japan', domain: 'Smart Industry & Automation', ecosystemVision: 'Corporate AI, automation, and industrial applications.', strategicValue: 'Japanese perspective on corporate AI and industrial automation.', link: 'https://www.ai-expo.jp' },
  { month: 'Apr', name: 'VTEX DAY', date: '16 a 17', location: 'São Paulo, SP, Brazil', domain: 'Digital Commerce', ecosystemVision: "One of the world's largest digital commerce events.", strategicValue: 'Global forum on the future of digital retail and sales.', link: 'https://vtexday.vtex.com/' },
  { month: 'Apr', name: 'Global Health & Inn.', date: '18 a 19', location: 'New Haven, CT, USA', domain: 'Social Impact & HealthTech', ecosystemVision: 'Global health innovation and social impact.', strategicValue: 'Innovation for global health and positive societal impact.', link: 'https://ghic.uniteforsight.org/register' },
  { month: 'Apr', name: 'World Economic Forum (WEF)', date: '19 a 23', location: 'Davos, Switzerland', domain: 'Global Governance & Leadership', ecosystemVision: 'Global leadership forum discussing systemic innovation, AI, and ethics.', strategicValue: 'Where global leaders define the systemic innovation and ethical AI agenda.', link: 'https://www.weforum.org/meetings/world-economic-forum-annual-meeting-2026/' },
  { month: 'Apr', name: 'Adobe Summit', date: '19 a 22', location: 'Las Vegas, NV, USA', domain: 'Experience Excellence', ecosystemVision: 'Digital marketing and customer experience innovation.', strategicValue: 'Focus on marketing, design, and AI-driven customer journeys.', link: 'https://summit.adobe.com/na/' },
  { month: 'Apr', name: 'Black Hat ASIA', date: '21 a 24', location: 'Marina Bay, Singapore', domain: 'Cyber Resilience', ecosystemVision: 'Elite technical forum for cybersecurity.', strategicValue: 'Elite offensive and defensive security in the Asia-Pacific.', link: 'https://blackhat.com/asia-26/' },
  { month: 'Apr', name: 'Google Cloud Next', date: '22 a 24', location: 'Las Vegas, NV, USA', domain: 'Cloud & GenAI Infrastructure', ecosystemVision: 'Cloud, generative AI, and security conference.', strategicValue: 'Critical cloud launches and Google intelligence services.', link: 'https://cloud.withgoogle.com/next/25' },
  { month: 'Apr', name: 'Collaboration Meeting', date: '22 a 23', location: 'Jeddah, Saudi Arabia', domain: 'Geopolitics of Innovation', ecosystemVision: 'WEF forum on global growth and tech cooperation.', strategicValue: 'Geopolitics of global technological collaboration.', link: 'https://www.weforum.org/meetings/world-economic-forum-on-global-collaboration-and-growth-2026/' },
  { month: 'Apr', name: 'Startup Grind Global', date: '27 a 29', location: 'Silicon Valley, CA, USA', domain: 'Venturing & Growth', ecosystemVision: 'Founder-focused event with VC networking.', strategicValue: 'Connecting high-impact founders with global venture capital.', link: 'https://www.startupgrind.tech' },
  { month: 'Apr', name: 'Agrishow', date: '27/04 a 01/05', location: 'Ribeirão Preto, SP, Brazil', domain: 'AgroTech', ecosystemVision: 'Largest agricultural tech fair in Latin America.', strategicValue: 'Leading innovation hub for the Latin American agribusiness.', link: 'https://www.agrishow.com.br' },
  { month: 'May', name: 'Bett Brasil', date: '5 a 8', location: 'São Paulo, SP, Brazil', domain: 'EdTech & Human Capital', ecosystemVision: 'Main innovation hub for education in Latin America.', strategicValue: 'Central hub for transforming education through tech in LatAm.', link: 'https://brasil.bettshow.com/' },
  { month: 'May', name: 'Gramado Summit', date: '6 a 8', location: 'Gramado, RS, Brazil', domain: 'Regional Ecosystems', ecosystemVision: 'Connects startups and investors in a business fair.', strategicValue: 'Business fair focused on Brazilian entrepreneurship.', link: 'https://www.gramadosummit.com' },
  { month: 'May', name: 'Web Summit Vancouver', date: '11 a 14', location: 'Vancouver, Canada', domain: 'Global Ecosystems', ecosystemVision: 'International conference gathering global leaders.', strategicValue: 'New North American headquarters for the global tech summit.', link: 'https://vancouver.websummit.com/' },
  { month: 'May', name: 'Women in Tech Global', date: '12 a 15', location: 'Virtual', domain: 'Diversity & Talent Strategy', ecosystemVision: 'Focus on women in AI, leadership, and engineering.', strategicValue: 'Promoting female leadership in AI and engineering.', link: 'https://www.womentech.net/' },
  { month: 'May', name: 'SaaStr Annual', date: '12 a 14', location: 'SF Bay Area, CA, USA', domain: 'SaaS Business & B2B AI', ecosystemVision: 'Largest event for SaaS and B2B AI executives.', strategicValue: 'The premier forum for Software-as-a-Service business models.', link: 'https://www.saastrannual.com' },
  { month: 'May', name: 'AI Festival SP', date: '13 a 14', location: 'São Paulo, SP, Brazil', domain: 'AI-First Business Strategy', ecosystemVision: 'Strategies for "AI-first" businesses.', strategicValue: 'Transforming organizations into AI-driven entities.', link: 'https://pages.startse.com/ai-festival' },
  { month: 'May', name: 'SP Innovation Week', date: '13 a 15', location: 'São Paulo, SP, Brazil', domain: 'Science & Entrepreneurship', ecosystemVision: 'Integrates technology, science, and entrepreneurship.', strategicValue: 'Bridging scientific research and the tech market.', link: 'https://saopauloinnovationweek.com.br/' },
  { month: 'May', name: 'Bett UK', date: '21 a 23', location: 'London, UK', domain: 'EdTech & Human Capital', ecosystemVision: "The world's largest EdTech (educational technology) event.", strategicValue: 'Premier global gathering for educational technology innovation.', link: 'https://www.naht.org.uk/BETT-2026' },
  { month: 'May', name: 'Rio2C', date: '26 a 31', location: 'Rio de Janeiro, RJ, Brazil', domain: 'Creative Economy', ecosystemVision: 'Intersection of creativity, games, and technology.', strategicValue: "Latin America's largest creative and tech gathering.", link: 'https://www.rio2c.com' },
  { month: 'May', name: 'Dublin Tech Summit', date: '27 a 28', location: 'Dublin, Ireland', domain: 'Sustainability & ESG', ecosystemVision: 'Discussing the future of tech and sustainability.', strategicValue: 'Focus on environmental and social sustainability via tech.', link: 'https://www.dublintechsummit.tech' },
  { month: 'Jun', name: 'SXSW London', date: '1 a 6', location: 'London, UK', domain: 'Cultural Trends & Business', ecosystemVision: 'European version focusing on creativity and culture.', strategicValue: "European debut of Austin's iconic innovation festival.", link: 'https://www.sxswlondon.com' },
  { month: 'Jun', name: 'Computex Taipei', date: '2 a 5', location: 'Taipei, Taiwan', domain: 'Tech Sovereignty & Hardware', ecosystemVision: 'Leadership in hardware, semiconductors, and AI.', strategicValue: 'Global leader in hardware infrastructure and chips.', link: 'https://www.computextaipei.com.tw' },
  { month: 'Jun', name: 'Money20/20 Europe', date: '2 a 4', location: 'Amsterdam, Netherlands', domain: 'Fintech & Digital Banking', ecosystemVision: 'Future of money, fintech, and digital payments.', strategicValue: 'The epicenter of the future of money and payments.', link: 'https://europe.money2020.com/' },
  { month: 'Jun', name: 'Web Summit Rio', date: '8 a 11', location: 'Rio de Janeiro, RJ, Brazil', domain: 'Global Ecosystems', ecosystemVision: 'Brazilian edition gathering startups and global leaders.', strategicValue: 'Massive meeting of tech and global business in Brazil.', link: 'https://rio.websummit.com/' },
  { month: 'Jun', name: 'London Tech Week', date: '8 a 12', location: 'London, UK', domain: 'Ecosystem Vitality', ecosystemVision: 'Week dedicated to innovation and startups in London.', strategicValue: "Networking week in the heart of Europe's financial center.", link: 'https://www.londontechweek.com' },
  { month: 'Jun', name: 'Future Festival NY', date: '9', location: 'New York, NY, USA', domain: 'Business Intelligence & Trends', ecosystemVision: 'Innovation and megatrends workshops.', strategicValue: 'Strategic insights on market trends in New York.', link: 'https://www.futurefestival.com/newyork' },
  { month: 'Jun', name: 'Fintouch São Paulo', date: '10', location: 'São Paulo, SP, Brazil', domain: 'Fintech & Regulation', ecosystemVision: 'Financial ecosystem trends.', strategicValue: 'Critical trends for the digital finance sector.', link: 'https://www.sympla.com.br/evento/fintouch-26-edicao-sao-paulo-sp/3249362' },
  { month: 'Jun', name: 'CIDE - Innovation in Electric Energy', date: '10–11', location: 'São Paulo, SP, Brazil', domain: 'Smart Energy & Infrastructure', ecosystemVision: 'Innovation focused on the modernization and efficiency of power distribution.', strategicValue: 'Strategic networking among utilities, regulatory bodies, and tech providers.', link: 'https://cidebrasil.com.br/' },
  { month: 'Jun', name: 'Viva Technology', date: '17 a 20', location: 'Paris, France', domain: 'Open Innovation & Venturing', ecosystemVision: 'Largest European startup event; 10th anniversary.', strategicValue: 'Essential European startup forum.', link: 'https://vivatech.com/' },
  { month: 'Jun', name: 'Minas Summit', date: '17 a 18', location: 'Belo Horizonte, MG, Brazil', domain: 'Regional Ecosystems', ecosystemVision: 'Largest innovation event in Minas Gerais.', strategicValue: "Connecting innovation and business in Brazil's MG region.", link: 'https://www.minassummit.com.br' },
  { month: 'Jun', name: 'BIO International', date: '22 a 25', location: 'San Diego, CA, USA', domain: 'Deep Tech & Life Sciences', ecosystemVision: 'Essential for biological deep tech and health.', strategicValue: 'Critical for health consulting and advanced biotech.', link: 'https://convention.bio.org/' },
  { month: 'Jun', name: 'Summit de IA Brasil', date: '18,19 e 20', location: 'Joinville, SC, Brazil', domain: 'Applied Artificial Intelligence', ecosystemVision: 'Largest AI ecosystem in Latin America.', strategicValue: 'Focus on results-driven AI in the LatAm market.', link: 'https://www.summitdeinteligenciaartificial.com/' },
  { month: 'Jun', name: 'AI Festival', date: '21 a 22', location: 'Milan, Italy', domain: 'Applied Artificial Intelligence', ecosystemVision: 'The International Artificial Intelligence Festival.', strategicValue: 'International festival focused on the advancement of AI in Europe.', link: 'https://en.aifestival.it/' },
  { month: 'Jun', name: 'New Champions (WEF)', date: '23 a 25', location: 'Dalian, China', domain: 'Emerging Global Leadership', ecosystemVision: 'WEF gathering for business leaders on cutting-edge innovation.', strategicValue: 'Forum for leaders focused on pioneering innovation.', link: 'https://www.weforum.org/meetings/annual-meeting-of-the-new-champions-2026/' },
  { month: 'Jul', name: 'Rio Innovation Week', date: '4 a 7', location: 'Rio de Janeiro, RJ, Brazil', domain: 'Ecosystems & Impact', ecosystemVision: 'Blends business, technology, and social impact.', strategicValue: 'Platform mixing tech, society, and business innovation.', link: 'https://www.rioinnovationweek.com.br' },
  { month: 'Jul', name: 'SP Beyond Business', date: '9 a 16', location: 'São Paulo, SP, Brazil', domain: 'Business Transformation', ecosystemVision: 'Innovation debates beyond tech startups.', strategicValue: 'Innovation applied to traditional markets.', link: 'https://sp2b.com.br/' },
  { month: 'Jul', name: 'DeepTech Summit', date: '10 a 14', location: 'São Paulo, SP, Brazil', domain: 'Science-as-a-Business', ecosystemVision: 'Science and advanced engineering solutions.', strategicValue: 'Heavy science and high-end engineering solutions.', link: 'https://emergebrasil.in/deep-tech-summit/' },
  { month: 'Jul', name: 'XVII SBBN Congress', date: '14–17', location: 'São Paulo, SP, Brazil', domain: 'Deep Tech & Life Sciences', ecosystemVision: 'Integration of scientific knowledge and experimental biology.', strategicValue: 'Academic collaboration hub for biology and biotech societies.', link: 'https://2026.fesbe.org.br/' },
  { month: 'Jul', name: 'Startup Summit', date: '26 a 28', location: 'Florianópolis, SC, Brazil', domain: 'Ecosystem Vitality', ecosystemVision: 'Innovation hub of Florianópolis.', strategicValue: "Southern Brazil's premier tech and startup hub.", link: 'https://www.startupsummit.com.br' },
  { month: 'Aug', name: 'Black Hat USA', date: '1 a 6', location: 'Las Vegas, NV, USA', domain: 'Cyber Resilience', ecosystemVision: 'Elite technical forum for cybersecurity.', strategicValue: 'The most prestigious technical forum for digital security.', link: 'https://blackhat.com/us-25/' },
  { month: 'Aug', name: 'Conta Azul Con', date: '5 a 6', location: 'São Paulo, SP, Brazil', domain: 'SME Innovation & Finance', ecosystemVision: 'Focus on accounting, management, and growth.', strategicValue: 'Empowering small and medium enterprises via tech.', link: 'https://con.contaazul.com/' },
  { month: 'Aug', name: 'Scientifica', date: '22', location: 'Zurich, Switzerland', domain: 'Science-as-a-Business', ecosystemVision: "Switzerland's largest science festival.", strategicValue: 'Major festival for science and technological innovation.', link: 'https://scientifica.ch/' },
  { month: 'Sep', name: 'Hacktown', date: '3 a 7', location: 'S. Rita Sapucaí, MG, Brazil', domain: 'Creative Economy', ecosystemVision: 'Festival transforming the city into a tech stage.', strategicValue: '"SXSW-style" festival connecting tech and creativity.', link: 'https://www.hacktown.com.br' },
  { month: 'Sep', name: 'IFA Berlin', date: '4 a 8', location: 'Berlin, Germany', domain: 'Future Tech & Consumer', ecosystemVision: 'Consumer electronics and startups (IFA Next).', strategicValue: "Europe's consumer electronics giant with a startup focus.", link: 'https://www.ifa-berlin.com' },
  { month: 'Sep', name: 'Hotmart Fire', date: '10 a 12', location: 'Belo Horizonte, MG, Brazil', domain: 'Experience & Digital Sales', ecosystemVision: 'Digital business, marketing, and online education.', strategicValue: 'Marketing, content creation, and the creator economy.', link: 'https://fire.hotmart.com/' },
  { month: 'Sep', name: 'Dreamforce', date: '15 a 17', location: 'San Francisco, CA, USA', domain: 'Cloud & CRM Intelligent', ecosystemVision: 'Salesforce event focusing on CRM and AI.', strategicValue: 'Redefining the future of CRM with AI.', link: 'https://www.salesforce.com/dreamforce/' },
  { month: 'Sep', name: 'Semana Caldeira', date: '21 a 25', location: 'Porto Alegre, RS, Brazil', domain: 'Ecosystem Vitality', ecosystemVision: 'Collaborative event dedicated to connections.', strategicValue: 'Focus on networking and corporate innovation.', link: 'https://institutocaldeira.org.br/programas/semana-caldeira-2026/' },
  { month: 'Sep', name: 'ACE Summit', date: '22', location: 'São Paulo, SP, Brazil', domain: 'Open Innovation & Corporates', ecosystemVision: 'Corporate innovation discussion.', strategicValue: 'Total focus on innovation for large corporations.', link: 'https://www.acesummit.com.br' },
  { month: 'Sep', name: 'WorldSkills Shanghai', date: '22 a 27', location: 'Shanghai, China', domain: 'Skills of the Future', ecosystemVision: 'Chinese conference for AI in industry and government.', strategicValue: 'AI applied to industry and high-skilled human capital.', link: 'https://worldskills2026.com/' },
  { month: 'Sep', name: 'Bett Brasil ASIA', date: '23 a 24', location: 'Kuala Lumpur, Malaysia', domain: 'EdTech & Human Capital', ecosystemVision: "Asia's version of the premier EdTech event.", strategicValue: 'Innovation hub for education in the Asian market.', link: 'https://asia.bettshow.com/Home' },
  { month: 'Sep', name: 'Bits & Pretzels', date: '28 a 30', location: 'Munich, Germany', domain: 'Venturing & Growth', ecosystemVision: 'Founder festival during Oktoberfest.', strategicValue: "Startups and founders' gathering during Oktoberfest.", link: 'https://www.bitsandpretzels.com' },
  { month: 'Sep', name: 'Future Festival Toronto', date: '29/09 a 01/10', location: 'Toronto, Canada', domain: 'Business Intelligence & Trends', ecosystemVision: 'Innovation and megatrends workshops.', strategicValue: 'Immersive workshops on multi-industry futures.', link: 'https://www.futurefestival.com' },
  { month: 'Sep', name: 'Arena Digitalks', date: 'TBD', location: 'São Paulo, SP, Brazil', domain: 'Digital Experience', ecosystemVision: 'Debates on the digital market and creativity.', strategicValue: 'Forum for digital market trends and new media.', link: 'https://www.digitalks.com.br' },
  { month: 'Oct', name: 'TechCrunch Disrupt', date: '13 a 15', location: 'San Francisco, CA, USA', domain: 'Venturing & Growth', ecosystemVision: 'Focus on startup growth and investment.', strategicValue: "Launchpad for the world's most disruptive startups.", link: 'https://techcrunch.com/events/tc-disrupt-2026/' },
  { month: 'Oct', name: 'CEATEC', date: '13 a 16', location: 'Tokyo, Japan', domain: 'Smart City & IoT', ecosystemVision: 'IoT, robotics, and Japan\'s "Society 5.0".', strategicValue: 'Robotics and IoT embedded in the "Society 5.0" vision.', link: 'https://www.ceatec.com/en/' },
  { month: 'Oct', name: 'Korea Electronics', date: '13 a 16', location: 'Seoul, South Korea', domain: 'Tech Sovereignty & Hardware', ecosystemVision: 'Semiconductors and embedded AI.', strategicValue: 'Key reference for hardware and AI in Korea.', link: 'https://www.kes.org/' },
  { month: 'Oct', name: 'LAVCA Week', date: '19 a 21', location: 'New York, NY, USA', domain: 'Capital Markets & Invest.', ecosystemVision: "VC and Private Equity investors' meeting.", strategicValue: 'Strategic PE and VC meeting in New York.', link: 'https://www.lavcaweek.org/' },
  { month: 'Oct', name: 'Gartner Symposium', date: '19 a 22', location: 'Orlando, FL, USA', domain: 'Executive Strategy & CIOs', ecosystemVision: 'Strategic conference for CIOs and leaders.', strategicValue: 'The definitive conference for IT strategy leaders.', link: 'https://www.gartner.com/en/conferences/na/symposium-us' },
  { month: 'Oct', name: 'HR Tech Conference', date: '20 a 22', location: 'Las Vegas, NV, USA', domain: 'Future of Work', ecosystemVision: 'HR technology and digital transformation.', strategicValue: 'Tech transforming people management and work.', link: 'https://www.hrtechnologyconference.com' },
  { month: 'Oct', name: 'Oracle AI World', date: '26 a 29', location: 'Las Vegas, NV, USA', domain: 'Cloud & Data Management', ecosystemVision: 'AI, data, and cloud applications from Oracle.', strategicValue: "Oracle's innovations in data infrastructure and AI.", link: 'https://www.oracle.com/ai-world/' },
  { month: 'Nov', name: 'Smart City Expo', date: '3 a 5', location: 'Barcelona, Spain', domain: 'Sustainability & GovTech', ecosystemVision: 'Smart cities, mobility, and GovTech.', strategicValue: "World's largest smart city and urbanism congress.", link: 'https://www.smartcityexpo.com/' },
  { month: 'Nov', name: 'CIIE', date: '05 a 10', location: 'Shanghai, China', domain: 'Geopolitics & Supply Chain', ecosystemVision: 'Industrial innovation and global supply chain.', strategicValue: 'Tech applied to global trade and supply chains.', link: 'https://www.ciie.org' },
  { month: 'Nov', name: 'AI EXPO TOKYO (Autumn)', date: '11 a 13', location: 'Chiba, Japan', domain: 'Smart Industry & Automation', ecosystemVision: 'Corporate AI and industrial applications.', strategicValue: 'Second annual edition focusing on industrial AI.', link: 'https://www.ai-expo.jp' },
  { month: 'Nov', name: 'Web Summit Lisbon', date: '9 a 12', location: 'Lisbon, Portugal', domain: 'Global Ecosystems', ecosystemVision: "One of the world's largest tech events.", strategicValue: "Considered Europe's premier technology event.", link: 'https://websummit.com/' },
  { month: 'Nov', name: 'Adobe MAX', date: '10 a 12', location: 'Miami Beach, FL, USA', domain: 'Experience Excellence', ecosystemVision: 'Largest creativity and generative AI conference.', strategicValue: 'The peak of applied creativity and AI design tools.', link: 'https://www.adobe.com/max.html' },
  { month: 'Nov', name: "REC'N'PLAY", date: '11 a 14', location: 'Recife, PE, Brazil', domain: 'Creative Economy', ecosystemVision: 'Technology, culture, and innovation festival.', strategicValue: 'Uniting tech and culture at the Porto Digital hub.', link: 'https://www.recnplay.pe' },
  { month: 'Nov', name: 'Slush', date: '18 a 19', location: 'Helsinki, Finland', domain: 'Venturing & Growth', ecosystemVision: 'Connects founders and investors.', strategicValue: 'High-focus networking between founders and capital.', link: 'https://www.slush.org' },
  { month: 'Nov', name: 'AWS re:Invent', date: '30/11 a 04/12', location: 'Las Vegas, NV, USA', domain: 'Cloud & GenAI Infrastructure', ecosystemVision: 'Cloud computing, AI, and AWS launches.', strategicValue: "The world's largest cloud computing event.", link: 'https://www.reinvent.awsevents.com' },
  { month: 'Dec', name: 'Black Hat MEA', date: '01 a 03', location: 'Riyadh, Saudi Arabia', domain: 'Cyber Resilience', ecosystemVision: 'Elite cybersecurity technical forum for the Middle East.', strategicValue: 'Technical security focus for the MEA region.', link: 'https://blackhatmea.com/' },
];

// Process and export events
export const events: InnovationEvent[] = rawEvents.map((event, index) => {
  const country = extractCountry(event.location);
  const city = extractCity(event.location);
  
  return {
    id: `event-${index + 1}`,
    name: event.name,
    month: event.month,
    date: event.date,
    location: event.location,
    city,
    country,
    countryCode: countryToCode[country] || 'XX',
    continent: countryToContinent[country] || 'Unknown',
    domain: event.domain,
    ecosystemVision: event.ecosystemVision,
    strategicValue: event.strategicValue,
    officialLink: event.link,
    modality: event.location.toLowerCase().includes('virtual') ? 'virtual' : 'in-person',
    size: determineSize(event.name, event.strategicValue),
    audienceProfile: determineAudience(event.domain, event.strategicValue),
    quarter: getQuarter(event.month),
    strategicDomain: domainClassification[event.domain] || 'Ecosystems & Venture',
    userObjective: determineObjectives(event.domain, event.strategicValue),
  };
});

// Export unique values for filters
export const uniqueCountries = [...new Set(events.map(e => e.country))].sort();
export const uniqueContinents = [...new Set(events.map(e => e.continent))].filter(c => c !== 'Unknown').sort();
export const uniqueDomains = [...new Set(events.map(e => e.strategicDomain))].sort();
export const uniqueMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const domainIcons: Record<string, string> = {
  'Technology & Intelligence': '🚀',
  'Digital Business & Platforms': '🏗️',
  'Trust & Security': '🔐',
  'Ecosystems & Venture': '🌍',
  'Sustainability & Society': '🌱',
};

export const continentColors: Record<string, string> = {
  'North America': '#2F6FA3',
  'South America': '#22C55E',
  'Europe': '#8B5CF6',
  'Asia': '#F59E0B',
  'Middle East': '#EF4444',
  'Africa': '#EC4899',
  'Oceania': '#06B6D4',
};
