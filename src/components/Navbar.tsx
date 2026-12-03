import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check, Copy, Github, Linkedin } from 'lucide-react';

const EMAIL = 'Jppsc2005@gmail.com';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      {/* Top hairline scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#00E599] via-[#22D3EE] to-[#00E599]"
      />

      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border-slate-700/70 bg-[#0B1221]/85 shadow-xl shadow-black/40 backdrop-blur-xl'
              : 'border-slate-800/60 bg-[#0B1221]/50 backdrop-blur-md'
          }`}
        >
          <a
            href="#topo"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#00E599]/35 bg-[#00E599]/10 font-mono text-xs font-bold text-[#00E599] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#00E599]/20">
              JP
            </span>
            <span className="hidden font-display text-base tracking-tight sm:inline">
              João Paulo
            </span>
          </a>

          <nav aria-label="Navegação principal" className="flex items-center gap-1 sm:gap-2">
            <a
              href="#projetos"
              className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white sm:text-sm"
            >
              Projetos
            </a>
            <a
              href="#sobre"
              className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white sm:text-sm"
            >
              Sobre &amp; Stack
            </a>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copiar ${EMAIL}`}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-all hover:border-[#00E599]/45 hover:text-[#00E599] cursor-pointer md:inline-flex"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#00E599]" />
                  <span className="text-[#00E599]">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>E-mail</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/jpsc17"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-sky-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
