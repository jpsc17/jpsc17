import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { resolvePublicAsset } from '../utils/assetUrl';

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
          className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Contato
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Aberto a conversas sobre desenvolvimento back-end, projetos full-stack e vagas de
                TI. Respondo mais rápido por e-mail ou LinkedIn.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-[#060A14]/90 px-4 py-3 text-left transition-colors hover:border-[#00E599]/50 cursor-pointer"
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

              <div className="grid grid-cols-2 gap-2.5">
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

                <a
                  href={resolvePublicAsset('/curriculo.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-3 text-xs font-bold text-slate-200 transition-colors hover:border-[#2DD4BF]/50 hover:bg-slate-800 hover:text-white"
                >
                  <FileText className="h-4 w-4 shrink-0" />
                  <span>Currículo PDF</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
