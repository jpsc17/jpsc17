import seducLogo from '../assets/institutions/seduc-pa.png';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';
import { GithubEditorialSection } from './GithubEditorialSection';

export function TelemetryMilestonesSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].beyondCode;
  const milestones = UI_COPY[lang].milestones;

  return (
    <section
      id="metricas"
      className="relative z-10 scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        {/* Painel Completo de Métricas do GitHub */}
        <GithubEditorialSection />

        {/* Marcos presenciais e entregas técnicas */}
        <div id="marcos" className="scroll-mt-24 flex flex-col gap-6 pt-2">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
              {lang === 'en' ? '// MILESTONES & EVENTS' : '// MARCOS & EVENTOS'}
            </span>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              {copy.milestonesHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {milestones.items.map((item) => {
              const badge = copy.milestoneBadges[item.id] ?? item.date;

              return (
                <article key={item.id} className="group flex flex-col gap-3">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)]">
                    <img
                      src={item.image ? resolvePublicAsset(item.image) : seducLogo}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-col items-start gap-1">
                    <span className="rounded-[2px] bg-[var(--amber-tint)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--on-amber-tint)]">
                      {badge}
                    </span>
                    <h4 className="mt-1 font-display text-base font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
