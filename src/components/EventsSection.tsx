import React, { useState, useMemo } from 'react';
import { useI18n } from '@/lib/i18n';
import { events, uniqueDomains, uniqueContinents, uniqueMonths, domainIcons } from '@/data/events';
import { EventCard } from './EventCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  X, 
  Filter, 
  ChevronDown,
  Rocket,
  Building2,
  Shield,
  Globe2,
  Leaf,
  GraduationCap,
  Handshake,
  Wrench,
  FlaskConical
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface Filters {
  search: string;
  domains: string[];
  continents: string[];
  quarters: string[];
  objectives: string[];
  sizes: string[];
  modalities: string[];
}

const objectiveOptions = [
  { id: 'Learn & Trends', icon: GraduationCap, label: 'Learn & Trends' },
  { id: 'Network & Deals', icon: Handshake, label: 'Network & Deals' },
  { id: 'Build & Scale', icon: Wrench, label: 'Build & Scale' },
  { id: 'Experiment & Innovation', icon: FlaskConical, label: 'Experiment & Innovation' },
];

const domainOptions = [
  { id: 'Technology & Intelligence', icon: Rocket, emoji: '🚀' },
  { id: 'Digital Business & Platforms', icon: Building2, emoji: '🏗️' },
  { id: 'Trust & Security', icon: Shield, emoji: '🔐' },
  { id: 'Ecosystems & Venture', icon: Globe2, emoji: '🌍' },
  { id: 'Sustainability & Society', icon: Leaf, emoji: '🌱' },
];

export function EventsSection() {
  const { t } = useI18n();
  const [filters, setFilters] = useState<Filters>({
    search: '',
    domains: [],
    continents: [],
    quarters: [],
    objectives: [],
    sizes: [],
    modalities: [],
  });
  const [showFilters, setShowFilters] = useState(true);

  const toggleFilter = (category: keyof Filters, value: string) => {
    setFilters(prev => {
      const current = prev[category] as string[];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      domains: [],
      continents: [],
      quarters: [],
      objectives: [],
      sizes: [],
      modalities: [],
    });
  };

  const hasActiveFilters = useMemo(() => {
    return filters.search || 
           filters.domains.length > 0 || 
           filters.continents.length > 0 || 
           filters.quarters.length > 0 ||
           filters.objectives.length > 0 ||
           filters.sizes.length > 0 ||
           filters.modalities.length > 0;
  }, [filters]);

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      // Search
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          event.name.toLowerCase().includes(searchLower) ||
          event.city.toLowerCase().includes(searchLower) ||
          event.country.toLowerCase().includes(searchLower) ||
          event.domain.toLowerCase().includes(searchLower) ||
          event.ecosystemVision.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Domain
      if (filters.domains.length > 0 && !filters.domains.includes(event.strategicDomain)) {
        return false;
      }

      // Continent
      if (filters.continents.length > 0 && !filters.continents.includes(event.continent)) {
        return false;
      }

      // Quarter
      if (filters.quarters.length > 0 && !filters.quarters.includes(event.quarter)) {
        return false;
      }

      // Objectives
      if (filters.objectives.length > 0) {
        const hasObjective = filters.objectives.some(obj => event.userObjective.includes(obj));
        if (!hasObjective) return false;
      }

      // Size
      if (filters.sizes.length > 0 && !filters.sizes.includes(event.size)) {
        return false;
      }

      // Modality
      if (filters.modalities.length > 0 && !filters.modalities.includes(event.modality)) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <section id="events" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('filter.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {filteredEvents.length} {t('filter.results')}
          </p>
        </div>

        {/* Search & Filter Toggle */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t('filter.search')}
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="pl-12 h-12 text-base rounded-xl border-border"
              />
              {filters.search && (
                <button
                  onClick={() => setFilters(prev => ({ ...prev, search: '' }))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 h-12 rounded-xl"
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </Button>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="lg"
                onClick={clearFilters}
                className="gap-2 h-12 text-muted-foreground hover:text-destructive"
              >
                <X className="w-4 h-4" />
                {t('filter.clear')}
              </Button>
            )}
          </div>
        </div>

        {/* Filters Panel */}
        <Collapsible open={showFilters}>
          <CollapsibleContent>
            <div className="max-w-6xl mx-auto mb-12 p-6 bg-card rounded-2xl border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Domain Filter */}
                <div>
                  <h4 className="font-medium text-sm text-foreground mb-3">{t('filter.domain')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {domainOptions.map((domain) => (
                      <Badge
                        key={domain.id}
                        variant={filters.domains.includes(domain.id) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/10 transition-colors"
                        onClick={() => toggleFilter('domains', domain.id)}
                      >
                        <span className="mr-1">{domain.emoji}</span>
                        {domain.id.split(' ')[0]}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Geography Filter */}
                <div>
                  <h4 className="font-medium text-sm text-foreground mb-3">{t('filter.geography')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {uniqueContinents.map((continent) => (
                      <Badge
                        key={continent}
                        variant={filters.continents.includes(continent) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/10 transition-colors"
                        onClick={() => toggleFilter('continents', continent)}
                      >
                        {continent}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Time Filter */}
                <div>
                  <h4 className="font-medium text-sm text-foreground mb-3">{t('filter.time')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Q1', 'Q2', 'Q3', 'Q4'].map((quarter) => (
                      <Badge
                        key={quarter}
                        variant={filters.quarters.includes(quarter) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/10 transition-colors"
                        onClick={() => toggleFilter('quarters', quarter)}
                      >
                        {quarter}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Objective Filter */}
                <div>
                  <h4 className="font-medium text-sm text-foreground mb-3">{t('filter.objective')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {objectiveOptions.map((obj) => (
                      <Badge
                        key={obj.id}
                        variant={filters.objectives.includes(obj.id) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/10 transition-colors"
                        onClick={() => toggleFilter('objectives', obj.id)}
                      >
                        <obj.icon className="w-3 h-3 mr-1" />
                        {obj.label.split(' ')[0]}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <h4 className="font-medium text-sm text-foreground mb-3">{t('filter.size')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {['mega', 'regional', 'niche'].map((size) => (
                      <Badge
                        key={size}
                        variant={filters.sizes.includes(size) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/10 transition-colors capitalize"
                        onClick={() => toggleFilter('sizes', size)}
                      >
                        {size === 'mega' ? 'Global' : size === 'regional' ? 'Regional' : 'Niche'}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Modality Filter */}
                <div>
                  <h4 className="font-medium text-sm text-foreground mb-3">{t('filter.modality')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {['in-person', 'hybrid', 'virtual'].map((modality) => (
                      <Badge
                        key={modality}
                        variant={filters.modalities.includes(modality) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/10 transition-colors capitalize"
                        onClick={() => toggleFilter('modalities', modality)}
                      >
                        {modality === 'in-person' ? 'In-Person' : modality === 'hybrid' ? 'Hybrid' : 'Virtual'}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">No events found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your filters or search terms</p>
            <Button variant="outline" onClick={clearFilters}>
              {t('filter.clear')}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
