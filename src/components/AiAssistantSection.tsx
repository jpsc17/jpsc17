import { useEffect, useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import { askCareerAssistant, type AssistantPresetId } from '../services/askAssistant';

export function AiAssistantSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].aiAssistant;

  const [activePreset, setActivePreset] = useState<AssistantPresetId | undefined>('seduc');
  const [question, setQuestion] = useState<string>(copy.initialQuestion);
  const [answer, setAnswer] = useState<string>(copy.initialAnswer);
  const [source, setSource] = useState<'api' | 'local'>('local');
  const [customInput, setCustomInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Sincroniza resposta inicial quando o usuário alterna PT | EN sem perder clareza
  useEffect(() => {
    if (!activePreset) return;
    const preset = copy.presets.find((item) => item.id === activePreset);
    if (preset) {
      setQuestion(preset.label);
      void askCareerAssistant(preset.label, lang, activePreset).then((res) => {
        setAnswer(res.answer);
        setSource(res.source);
      });
    }
  }, [lang, activePreset, copy.presets]);

  const handlePresetClick = async (presetId: AssistantPresetId, label: string) => {
    setActivePreset(presetId);
    setQuestion(label);
    setIsLoading(true);
    const res = await askCareerAssistant(label, lang, presetId);
    setAnswer(res.answer);
    setSource(res.source);
    setIsLoading(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed || isLoading) return;

    setActivePreset(undefined);
    setQuestion(trimmed);
    setCustomInput('');
    setIsLoading(true);

    const res = await askCareerAssistant(trimmed, lang);
    setAnswer(res.answer);
    setSource(res.source);
    setIsLoading(false);
  };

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
              {source === 'api' ? copy.sourceApi : copy.contextBadge}
            </span>
          </div>

          <div className="flex flex-col gap-6 p-5 sm:p-8">
            {/* 3 perguntas prontas clicáveis */}
            <div className="flex flex-wrap gap-2" role="group" aria-label={copy.heading}>
              {copy.presets.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => void handlePresetClick(preset.id, preset.label)}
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
                <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--ink-primary)] text-pretty">
                  {answer}
                </p>
              )}
            </div>

            {/* Input minimalista com borda inferior */}
            <form
              onSubmit={(event) => void handleSubmit(event)}
              className="flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:items-end"
            >
              <label className="flex flex-1 flex-col">
                <span className="sr-only">{copy.inputAria}</span>
                <input
                  id="ai-input"
                  type="text"
                  value={customInput}
                  onChange={(event) => setCustomInput(event.target.value)}
                  placeholder={copy.inputPlaceholder}
                  className="w-full rounded-none border-0 border-b border-[var(--border-hairline)] bg-transparent px-0 py-2 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={isLoading || !customInput.trim()}
                className="inline-flex shrink-0 items-center justify-center rounded-[2px] bg-[var(--accent-primary)] px-6 py-2 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer sm:text-sm"
              >
                {isLoading ? copy.submitLoading : copy.submitIdle}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
