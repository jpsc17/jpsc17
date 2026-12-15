import { useEffect, useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { useGithubStats } from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import {
  AI_MAX_PER_HOUR,
  AI_MAX_QUESTION_LENGTH,
  AI_MIN_QUESTION_LENGTH,
  askCustomQuestion,
  getAiRemainingQuota,
  getPresetAnswer,
  type AskSource,
  type AssistantPresetId,
} from '../services/askAssistant';

export function AiAssistantSection() {
  const { lang } = useLanguage();
  const { stats } = useGithubStats();
  const copy = UI_COPY[lang].aiAssistant;
  const liveMetrics = {
    totalCommits: stats.summary.totalCommits,
    totalRepos: stats.summary.totalRepos,
  };

  const [activePreset, setActivePreset] = useState<AssistantPresetId | undefined>('seduc');
  const [question, setQuestion] = useState<string>(copy.initialQuestion);
  const [answer, setAnswer] = useState<string>(copy.initialAnswer);
  const [source, setSource] = useState<AskSource>('preset');
  const [customInput, setCustomInput] = useState('');
  const [remaining, setRemaining] = useState<number>(AI_MAX_PER_HOUR);
  const [isLoading, setIsLoading] = useState(false);

  // Carrega a cota persistida em localStorage apenas após hidratação SSR
  useEffect(() => {
    setRemaining(getAiRemainingQuota());
  }, []);

  // Sincroniza resposta pronta (0 tokens) ao alternar PT | EN ou sincronizar commits ao vivo
  useEffect(() => {
    if (!activePreset) return;
    const preset = copy.presets.find((item) => item.id === activePreset);
    if (preset) {
      setQuestion(preset.label);
      const res = getPresetAnswer(activePreset, lang, {
        totalCommits: stats.summary.totalCommits,
        totalRepos: stats.summary.totalRepos,
      });
      setAnswer(res.answer);
      setSource('preset');
    }
  }, [
    lang,
    activePreset,
    copy.presets,
    stats.summary.totalCommits,
    stats.summary.totalRepos,
  ]);

  const handlePresetClick = (presetId: AssistantPresetId, label: string) => {
    setActivePreset(presetId);
    setQuestion(label);
    const res = getPresetAnswer(presetId, lang, liveMetrics);
    setAnswer(res.answer);
    setSource(res.source);
    setRemaining(res.remaining);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = customInput.trim();
    if (trimmed.length < AI_MIN_QUESTION_LENGTH || isLoading || remaining <= 0) return;

    setActivePreset(undefined);
    setQuestion(trimmed);
    setCustomInput('');
    setIsLoading(true);

    const res = await askCustomQuestion(trimmed, lang, liveMetrics);
    setAnswer(res.answer);
    setSource(res.source);
    setRemaining(res.remaining);
    setIsLoading(false);
  };

  const isExhausted = remaining <= 0;
  const trimmedLen = customInput.trim().length;

  const statusBadge =
    source === 'api'
      ? copy.sourceApi
      : source === 'preset'
        ? copy.presetInstantBadge
        : copy.contextBadge;

  return (
    <section
      id="ia-assistente"
      className="relative z-10 scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex max-w-2xl flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
            {copy.eyebrow}
          </span>
          <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
            {copy.heading}
          </h2>
        </div>

        {/* Terminal Editorial Limpo (cantos secos 2px, zero balão de chat) */}
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-5 py-2.5 sm:px-6">
            <span className="font-mono text-xs text-[var(--ink-secondary)]">
              {copy.terminalHeader}
            </span>
            <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
              {statusBadge}
            </span>
          </div>

          <div className="flex flex-col gap-6 p-5 sm:p-8">
            {/* 3 perguntas prontas clicáveis — 100% locais, 0 tokens */}
            <div className="flex flex-wrap gap-2" role="group" aria-label={copy.heading}>
              {copy.presets.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset.id, preset.label)}
                    className={`rounded-[2px] border px-3.5 py-1.5 text-left font-mono text-xs transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-container)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Resposta objetiva em hairline Teal */}
            <div className="flex flex-col gap-1.5 border-l-2 border-l-[var(--accent-primary)] py-1 pl-4">
              <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                {`> ${question}`}
              </span>
              {isLoading ? (
                <div className="flex items-center gap-2 py-2 font-mono text-xs text-[var(--ink-secondary)]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>{copy.submitLoading}</span>
                </div>
              ) : (
                <>
                  <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--ink-primary)] text-pretty">
                    {answer}
                  </p>
                  {source === 'local-fallback' && (
                    <span className="pt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                      {copy.localFallbackNotice}
                    </span>
                  )}
                </>
              )}
            </div>

            {/* Input editorial com contraste refinado Light/Dark + travas e micro-dica */}
            <div className="flex flex-col gap-2.5 border-t border-[var(--border-hairline)] pt-4">
              <form
                onSubmit={(event) => void handleSubmit(event)}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <label className="flex flex-1 flex-col">
                  <span className="sr-only">{copy.inputAria}</span>
                  <input
                    id="ai-input"
                    type="text"
                    maxLength={AI_MAX_QUESTION_LENGTH}
                    disabled={isExhausted || isLoading}
                    value={customInput}
                    onChange={(event) => setCustomInput(event.target.value)}
                    placeholder={copy.inputPlaceholder}
                    className="w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-3.5 py-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none dark:border-[#1A3631] dark:bg-[#0D1F1C] dark:focus:border-[#2DD4BF] disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isExhausted || isLoading || trimmedLen < AI_MIN_QUESTION_LENGTH}
                  className="inline-flex shrink-0 items-center justify-center rounded-[2px] bg-[var(--accent-primary)] px-6 py-2.5 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer sm:text-sm"
                >
                  {isLoading ? copy.submitLoading : copy.submitIdle}
                </button>
              </form>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={
                      isExhausted ? 'font-medium text-amber-500 dark:text-amber-400' : undefined
                    }
                  >
                    {`${remaining}/${AI_MAX_PER_HOUR} ${copy.remainingSuffix}`}
                  </span>
                  {isExhausted && (
                    <>
                      <span>·</span>
                      <span className="text-[var(--ink-secondary)]">{copy.limitReached}</span>
                      <a
                        href="#contato"
                        className="font-medium text-[var(--accent-primary)] transition-opacity hover:opacity-80"
                      >
                        {copy.limitContactCta}
                      </a>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2.5 tabular-nums">
                  {trimmedLen > 0 && trimmedLen < AI_MIN_QUESTION_LENGTH && (
                    <span className="font-medium text-[var(--accent-amber)]">
                      {copy.minCharsHint}
                    </span>
                  )}
                  <span>{`${customInput.length}/${AI_MAX_QUESTION_LENGTH}`}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
