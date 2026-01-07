import React, { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { events, continentColors, uniqueContinents } from '@/data/events';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';

// Simple SVG world map with interactive regions
export function WorldMap() {
  const { t } = useI18n();
  const [selectedContinent, setSelectedContinent] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const eventsByContinent = useMemo(() => {
    const grouped: Record<string, typeof events> = {};
    events.forEach(event => {
      if (!grouped[event.continent]) {
        grouped[event.continent] = [];
      }
      grouped[event.continent].push(event);
    });
    return grouped;
  }, []);

  const eventsByCountry = useMemo(() => {
    const grouped: Record<string, typeof events> = {};
    events.forEach(event => {
      if (!grouped[event.country]) {
        grouped[event.country] = [];
      }
      grouped[event.country].push(event);
    });
    return grouped;
  }, []);

  // Get unique countries with their event counts
  const countriesWithEvents = useMemo(() => {
    const countries: Array<{ name: string; count: number; continent: string; code: string }> = [];
    Object.entries(eventsByCountry).forEach(([country, countryEvents]) => {
      if (countryEvents.length > 0) {
        countries.push({
          name: country,
          count: countryEvents.length,
          continent: countryEvents[0].continent,
          code: countryEvents[0].countryCode,
        });
      }
    });
    return countries.sort((a, b) => b.count - a.count);
  }, [eventsByCountry]);

  const getFlagEmoji = (countryCode: string) => {
    if (countryCode === 'XX') return '🌍';
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  };

  const selectedEvents = selectedContinent 
    ? eventsByContinent[selectedContinent] || []
    : hoveredCountry 
    ? eventsByCountry[hoveredCountry] || []
    : [];

  return (
    <section id="map" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('map.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('map.explore')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Continent Selector */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">
              By Region
            </h3>
            <div className="space-y-2">
              {uniqueContinents.map((continent) => {
                const count = eventsByContinent[continent]?.length || 0;
                const isSelected = selectedContinent === continent;
                return (
                  <button
                    key={continent}
                    onClick={() => setSelectedContinent(isSelected ? null : continent)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                      isSelected 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-card border-border hover:border-primary/50'
                    }`}
                  >
                    <span className="font-medium">{continent}</span>
                    <Badge variant={isSelected ? 'secondary' : 'outline'}>
                      {count} events
                    </Badge>
                  </button>
                );
              })}
            </div>

            {/* Country List */}
            <div className="mt-8">
              <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                Top Countries
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-hide">
                {countriesWithEvents.slice(0, 10).map((country) => (
                  <button
                    key={country.name}
                    onMouseEnter={() => setHoveredCountry(country.name)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={() => {
                      setSelectedContinent(null);
                      setHoveredCountry(country.name);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                      hoveredCountry === country.name
                        ? 'bg-primary/5 border-primary/30'
                        : 'bg-card/50 border-transparent hover:bg-card'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-lg">{getFlagEmoji(country.code)}</span>
                      <span className="text-sm font-medium">{country.name}</span>
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {country.count}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Map Visualization */}
          <div className="lg:col-span-2">
            <div className="relative bg-card rounded-2xl border border-border p-6 map-glow min-h-[500px]">
              {/* Simple dot map representation */}
              <div className="relative w-full h-full min-h-[400px]">
                {/* World map background pattern */}
                <svg viewBox="0 0 800 400" className="w-full h-full opacity-20">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <circle cx="20" cy="20" r="1" fill="currentColor" className="text-primary" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Event dots positioned roughly on map */}
                <div className="absolute inset-0">
                  {/* North America cluster */}
                  <div className="absolute left-[15%] top-[25%] flex flex-wrap gap-1 max-w-[120px]">
                    {eventsByContinent['North America']?.slice(0, 8).map((event, i) => (
                      <div
                        key={event.id}
                        className="w-3 h-3 rounded-full bg-primary animate-pulse-glow"
                        style={{ animationDelay: `${i * 0.2}s` }}
                        title={event.name}
                      />
                    ))}
                  </div>

                  {/* South America cluster */}
                  <div className="absolute left-[25%] top-[60%] flex flex-wrap gap-1 max-w-[100px]">
                    {eventsByContinent['South America']?.slice(0, 6).map((event, i) => (
                      <div
                        key={event.id}
                        className="w-3 h-3 rounded-full bg-green-500 animate-pulse-glow"
                        style={{ animationDelay: `${i * 0.2}s` }}
                        title={event.name}
                      />
                    ))}
                  </div>

                  {/* Europe cluster */}
                  <div className="absolute left-[48%] top-[22%] flex flex-wrap gap-1 max-w-[100px]">
                    {eventsByContinent['Europe']?.slice(0, 6).map((event, i) => (
                      <div
                        key={event.id}
                        className="w-3 h-3 rounded-full bg-violet-500 animate-pulse-glow"
                        style={{ animationDelay: `${i * 0.2}s` }}
                        title={event.name}
                      />
                    ))}
                  </div>

                  {/* Middle East cluster */}
                  <div className="absolute left-[55%] top-[38%] flex flex-wrap gap-1 max-w-[80px]">
                    {eventsByContinent['Middle East']?.slice(0, 4).map((event, i) => (
                      <div
                        key={event.id}
                        className="w-3 h-3 rounded-full bg-red-500 animate-pulse-glow"
                        style={{ animationDelay: `${i * 0.2}s` }}
                        title={event.name}
                      />
                    ))}
                  </div>

                  {/* Asia cluster */}
                  <div className="absolute left-[72%] top-[30%] flex flex-wrap gap-1 max-w-[100px]">
                    {eventsByContinent['Asia']?.slice(0, 6).map((event, i) => (
                      <div
                        key={event.id}
                        className="w-3 h-3 rounded-full bg-amber-500 animate-pulse-glow"
                        style={{ animationDelay: `${i * 0.2}s` }}
                        title={event.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-3 text-xs">
                  {Object.entries(continentColors).slice(0, 5).map(([continent, color]) => (
                    <div key={continent} className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                      <span className="text-muted-foreground">{continent}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Events Panel */}
              {selectedEvents.length > 0 && (
                <div className="absolute right-4 top-4 bottom-4 w-72 bg-background/95 backdrop-blur-sm rounded-xl border border-border p-4 overflow-y-auto">
                  <h4 className="font-display font-semibold text-sm mb-3">
                    {selectedContinent || hoveredCountry} — {selectedEvents.length} events
                  </h4>
                  <div className="space-y-2">
                    {selectedEvents.slice(0, 8).map((event) => (
                      <a
                        key={event.id}
                        href={event.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-medium text-sm line-clamp-1 group-hover:text-primary transition-colors">
                            {event.name}
                          </span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0 text-muted-foreground" />
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {event.month}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {event.city}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
