import React from 'react';
import { useI18n } from '@/lib/i18n';
import { Linkedin, Twitter, Globe } from 'lucide-react';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer id="about" className="bg-foreground text-background py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-12">
            {/* Brand & Mission */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-background" />
                </div>
                <div>
                  <span className="font-display font-bold text-xl">InnovaHub</span>
                  <span className="text-primary-foreground/60 font-bold ml-1">2026</span>
                </div>
              </div>
              <p className="text-background/70 text-lg italic mb-6">
                "{t('footer.mission')}"
              </p>
              <p className="text-background/50 text-sm">
                {t('footer.tagline')}
              </p>
            </div>

            {/* Curator Info */}
            <div className="md:text-right">
              <p className="text-background/50 text-sm uppercase tracking-wider mb-3">
                {t('footer.curator')}
              </p>
              <h3 className="font-display text-2xl font-bold text-background mb-2">
                Fernando Leopoldino
              </h3>
              <p className="text-background/70 mb-4">
                Tech | Innovation | Business
              </p>
              <div className="flex items-center gap-1 md:justify-end mb-6">
                <span className="text-2xl">🇧🇷</span>
                <span className="text-background/60 text-sm">Brazil</span>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 md:justify-end">
                <a
                  href="https://linkedin.com/in/santosfernando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://x.com/LeopoldinoEx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-background/10 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-background/40 text-sm">
                © 2026 InnovaHub. {t('footer.rights')}.
              </p>
              <p className="text-background/40 text-sm">
                Curated with 💙 from Brazil
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
