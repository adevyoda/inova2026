import React from 'react';
import { InnovationEvent, domainIcons } from '@/data/events';
import { useI18n } from '@/lib/i18n';
import { Calendar, MapPin, ExternalLink, Users, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface EventCardProps {
  event: InnovationEvent;
}

export function EventCard({ event }: EventCardProps) {
  const { t } = useI18n();

  const getModalityLabel = (modality: string) => {
    switch (modality) {
      case 'in-person': return t('event.inPerson');
      case 'hybrid': return t('event.hybrid');
      case 'virtual': return t('event.virtual');
      default: return modality;
    }
  };

  const getSizeLabel = (size: string) => {
    switch (size) {
      case 'mega': return 'Global Mega Event';
      case 'regional': return 'Regional Hub';
      case 'niche': return 'Specialized';
      default: return size;
    }
  };

  const getFlagEmoji = (countryCode: string) => {
    if (countryCode === 'XX') return '🌍';
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  };

  return (
    <div className="group relative bg-card rounded-2xl border border-border overflow-hidden card-glow hover:shadow-lg transition-all duration-300">
      {/* Header with gradient */}
      <div className="relative h-32 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5">
        {/* Domain Badge */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className="text-xs font-medium">
            {domainIcons[event.strategicDomain] || '🚀'} {event.strategicDomain}
          </Badge>
          <Badge variant={event.size === 'mega' ? 'default' : 'outline'} className="text-xs">
            {getSizeLabel(event.size)}
          </Badge>
        </div>

        {/* Event Name */}
        <h3 className="font-display font-bold text-xl text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {event.name}
        </h3>
      </div>

      {/* Content */}
      <div className="p-5 pt-0 space-y-4">
        {/* Location & Date */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="flex items-center gap-1.5">
              <span className="text-lg">{getFlagEmoji(event.countryCode)}</span>
              <span className="line-clamp-1">{event.city}, {event.country}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span>{event.month} {event.date}, 2026</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {event.ecosystemVision}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className="text-xs">
            <Globe2 className="w-3 h-3 mr-1" />
            {getModalityLabel(event.modality)}
          </Badge>
          {event.audienceProfile.slice(0, 2).map((audience) => (
            <Badge key={audience} variant="outline" className="text-xs">
              <Users className="w-3 h-3 mr-1" />
              {audience}
            </Badge>
          ))}
        </div>

        {/* CTA */}
        <Button
          variant="default"
          className="w-full mt-2 group/btn"
          onClick={() => window.open(event.officialLink, '_blank')}
        >
          {t('event.visitSite')}
          <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-0.5 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
