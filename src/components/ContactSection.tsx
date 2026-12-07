import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contato"
      className="relative z-10 scroll-mt-24 border-t border-slate-800/80 bg-[#080E1C]/85 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-[#00E599]/25 bg-gradient-to-br from-[#0D1425] via-[#0B1622] to-[#081A18] p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#00E599]/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/30 bg-[#00E599]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#00E599]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E599] animate-pulse" />
                <span>Disponível para oportunidades Full-Stack</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Conecte-se comigo
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Acompanhe minha trajetória profissional no LinkedIn, explore meus repositórios no
                GitHub ou entre em contato direto por e-mail para projetos, estágios e vagas em
                desenvolvimento.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-[#060A14]/90 px-4 py-3 text-left transition-all hover:border-[#00E599]/50 cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Copiar e-mail direto
                  </span>
                  <span className="block truncate font-mono text-xs font-medium text-slate-100 sm:text-sm">
                    {PROFILE.email}
                  </span>
                </div>
                <span className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00E599]/15 text-[#00E599]">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </span>
              </button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-500/35 bg-sky-500/15 px-3.5 py-3 text-xs font-bold text-sky-300 transition-colors hover:bg-sky-500/25"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-3 text-xs font-bold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00E599] px-3.5 py-3 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#19F0A6]"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>E-mail</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
