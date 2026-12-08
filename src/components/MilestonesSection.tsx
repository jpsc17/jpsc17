import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';

export function MilestonesSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].milestones;

  return (
    <section
      id="marcos"
      aria-label={copy.eyebrow}
      className="relative z-10 border-t border-slate-800/70 bg-[#060A14] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#2DD4BF] uppercase">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {copy.items.map((item, idx) => {
            const isSeducLogo = item.id === 'apresentacao-sgep';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-800/90 bg-[#0D1425]/80 p-4 transition-colors duration-200 hover:border-slate-700 hover:bg-[#111A2C]"
              >
                {isSeducLogo ? (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700/70 bg-white p-1.5">
                    <img
                      src={seducLogo}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <img
                    src={resolvePublicAsset(item.image)}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-xl border border-slate-700/70 bg-[#080E1C] object-cover object-top"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] font-semibold tracking-wide text-[#2DD4BF]">
                    {item.date}
                  </span>
                  <h3 className="mt-0.5 font-display text-sm font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.summary}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
