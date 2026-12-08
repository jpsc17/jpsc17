import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';

/**
 * Opcional: preencha com sua chave pública do Web3Forms (https://web3forms.com)
 * ou defina VITE_WEB3FORMS_ACCESS_KEY no ambiente. Quando vazio, o formulário
 * abre o cliente de e-mail diretamente para jppsc2005@gmail.com.
 */
const WEB3FORMS_ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() || '';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

export function ContactSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].contact;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(
      lang === 'en' ? `Portfolio Contact — ${name}` : `Contato Portfólio — ${name}`,
    );
    const body = encodeURIComponent(`${name} (${senderEmail})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      openMailtoFallback();
      setSubmitStatus('mailto');
      setName('');
      setSenderEmail('');
      setMessage('');
      return;
    }

    setSubmitStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Contato Portfólio — ${name}`,
          from_name: name,
          email: senderEmail,
          message,
        }),
      });

      const data = (await response.json()) as { success?: boolean };
      if (response.ok && data.success) {
        setSubmitStatus('sent');
        setName('');
        setSenderEmail('');
        setMessage('');
      } else {
        setSubmitStatus('error');
        openMailtoFallback();
      }
    } catch {
      setSubmitStatus('error');
      openMailtoFallback();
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
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Coluna Esquerda: Resumo + Ações Diretas */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {copy.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {copy.description}
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-[#060A14]/90 px-4 py-3 text-left transition-colors hover:border-[#00E599]/50 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      {copy.copyEmailTitle}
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
                    <span>{copy.emailButton}</span>
                  </a>

                  <a
                    href={resolvePublicAsset('/curriculo.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-3 text-xs font-bold text-slate-200 transition-colors hover:border-[#2DD4BF]/50 hover:bg-slate-800 hover:text-white"
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    <span>{copy.resumeButton}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Coluna Direita: Formulário Minimalista de Contato */}
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-800/90 bg-[#060A14]/75 p-5 sm:p-6 lg:col-span-7"
            >
              <div className="mb-4">
                <h3 className="font-display text-lg font-bold text-white">{copy.formTitle}</h3>
                <p className="mt-1 text-xs text-slate-400">{copy.formSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-slate-300 uppercase"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (submitStatus !== 'idle') setSubmitStatus('idle');
                    }}
                    placeholder={copy.namePlaceholder}
                    className="w-full rounded-xl border border-slate-800 bg-[#0D1425] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#2DD4BF]/60 focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-slate-300 uppercase"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(event) => {
                      setSenderEmail(event.target.value);
                      if (submitStatus !== 'idle') setSubmitStatus('idle');
                    }}
                    placeholder={copy.emailPlaceholder}
                    className="w-full rounded-xl border border-slate-800 bg-[#0D1425] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#2DD4BF]/60 focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/20"
                  />
                </div>
              </div>

              <div className="mt-3.5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] font-medium text-slate-300 uppercase"
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (submitStatus !== 'idle') setSubmitStatus('idle');
                  }}
                  placeholder={copy.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-slate-800 bg-[#0D1425] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#2DD4BF]/60 focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/20"
                />
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitStatus === 'sending'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2DD4BF] px-5 py-2.5 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#5EEAD4] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer sm:text-sm"
                >
                  {submitStatus === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{copy.submitSending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{copy.submitIdle}</span>
                    </>
                  )}
                </button>

                {submitStatus === 'sent' && (
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00E599]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{copy.submitSuccess}</span>
                  </p>
                )}

                {submitStatus === 'mailto' && (
                  <p className="font-mono text-xs text-slate-300">{copy.submitMailtoFallback}</p>
                )}

                {submitStatus === 'error' && (
                  <p className="font-mono text-xs text-amber-300">{copy.submitError}</p>
                )}
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
