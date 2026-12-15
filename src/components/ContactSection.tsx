import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';
import { ScrollReveal } from './ScrollReveal';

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
      className="relative z-10 scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Esquerda: Chamada direta + fuso aberto (UTC-3) + ações */}
        <ScrollReveal amount="some" delay={0} className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
              {copy.eyebrow}
            </span>
            <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
              {copy.heading}
            </h2>
            <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink-secondary)] text-pretty">
              {copy.description}
            </p>
          </div>

          <div className="border-l-2 border-l-[var(--accent-primary)] pl-4">
            <span className="font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
              {copy.timezoneNote}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopy}
              title={PROFILE.email}
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[var(--border-hairline)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--bg-surface-container)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="text-[var(--accent-primary)]">{copy.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--ink-secondary)]" aria-hidden="true" />
                  <span>{copy.copyEmailTitle}</span>
                </>
              )}
            </button>

            <a
              href={resolvePublicAsset('/curriculo.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <span>{copy.resumeButton}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </ScrollReveal>

        {/* Direita: Formulário editorial minimalista com apenas bottom-border 1px */}
        <ScrollReveal amount="some" delay={0.08} className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                  {copy.nameLabel}
                </span>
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
                  className="w-full rounded-none border-0 border-b border-[var(--border-hairline)] bg-transparent px-0 py-2 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                  {copy.emailLabel}
                </span>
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
                  className="w-full rounded-none border-0 border-b border-[var(--border-hairline)] bg-transparent px-0 py-2 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                {copy.messageLabel}
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (submitStatus !== 'idle') setSubmitStatus('idle');
                }}
                placeholder={copy.messagePlaceholder}
                className="w-full resize-none rounded-none border-0 border-b border-[var(--border-hairline)] bg-transparent px-0 py-2 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </label>

            <div className="flex flex-col-reverse items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
              <div className="min-h-5">
                {submitStatus === 'sent' && (
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-primary)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copy.submitSuccess}</span>
                  </p>
                )}

                {submitStatus === 'mailto' && (
                  <p className="font-mono text-xs text-[var(--ink-secondary)]">
                    {copy.submitMailtoFallback}
                  </p>
                )}

                {submitStatus === 'error' && (
                  <p className="font-mono text-xs text-[var(--accent-amber)]">
                    {copy.submitError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'sending'}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--on-accent-primary)] transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {submitStatus === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{copy.submitSending}</span>
                  </>
                ) : (
                  <>
                    <span>{copy.submitIdle}</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
