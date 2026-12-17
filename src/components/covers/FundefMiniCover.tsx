import { useState } from 'react';
import seducLogo from '../../assets/institutions/seduc-pa.png';
import { useLanguage } from '../../context/LanguageContext';
import { resolvePublicAsset } from '../../utils/assetUrl';

const KPI_CARDS_PT = [
  {
    label: 'TOTAL LEVANTADO',
    value: 'R$ 1.340.000.000,00',
    sub: '49 lotes simulados',
    border: 'border-b-[#004A8F]',
    tone: 'text-[#0F172A]',
  },
  {
    label: 'PAGO CONFIRMADO',
    value: 'R$ 1.338.600.000,00',
    sub: '99,9% efetivado (demo)',
    border: 'border-b-[#15803D]',
    tone: 'text-[#004A8F]',
  },
  {
    label: 'EM REVISÃO',
    value: 'R$ 1.400.000,00',
    sub: 'Lote de conferência',
    border: 'border-b-[#DC2626]',
    tone: 'text-[#DC2626]',
  },
  {
    label: 'TITULARES (DEMO)',
    value: '26.300+',
    sub: 'CPFs anonimizados',
    border: 'border-b-[#0F172A]',
    tone: 'text-[#0F172A]',
  },
];

const KPI_CARDS_EN = [
  {
    label: 'TOTAL RAISED',
    value: 'R$ 1,340,000,000.00',
    sub: '49 simulated batches',
    border: 'border-b-[#004A8F]',
    tone: 'text-[#0F172A]',
  },
  {
    label: 'CONFIRMED PAID',
    value: 'R$ 1,338,600,000.00',
    sub: '99.9% settled (demo)',
    border: 'border-b-[#15803D]',
    tone: 'text-[#004A8F]',
  },
  {
    label: 'IN REVIEW',
    value: 'R$ 1,400,000.00',
    sub: 'Audit batch',
    border: 'border-b-[#DC2626]',
    tone: 'text-[#DC2626]',
  },
  {
    label: 'HOLDERS (DEMO)',
    value: '26,300+',
    sub: 'Anonymized CPFs',
    border: 'border-b-[#0F172A]',
    tone: 'text-[#0F172A]',
  },
];

const TABS_PT = [
  '1. Resumo Geral',
  '2. Beneficiários & Folhas',
  '3. Revisão',
  '4. Consulta CPF — anonimizado',
];

const TABS_EN = [
  '1. Overview',
  '2. Beneficiaries & Payroll',
  '3. Review',
  '4. CPF Lookup — anonymized',
];

export function FundefMiniCover({
  prefersReduced = false,
  variant = 'card',
}: {
  prefersReduced?: boolean;
  variant?: 'card' | 'modal';
}) {
  const { lang } = useLanguage();
  const [brasaoSrc, setBrasaoSrc] = useState(resolvePublicAsset('/projects/brasao-para.png'));
  const [banparaError, setBanparaError] = useState(false);

  const kpis = lang === 'en' ? KPI_CARDS_EN : KPI_CARDS_PT;
  const tabs = lang === 'en' ? TABS_EN : TABS_PT;
  const isModal = variant === 'modal';

  return (
    <div
      aria-hidden={isModal ? undefined : true}
      className={`flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4F6F9] text-[#0F172A] select-none ${
        !isModal && !prefersReduced
          ? 'transition-transform duration-500 ease-out group-hover/cover:scale-[1.03]'
          : ''
      }`}
    >
      {/* Topo institucional SEDUC-PA & Banpará */}
      <div>
        <div
          className={`flex items-center justify-between border-b border-slate-200 bg-white ${
            isModal ? 'px-3.5 py-1.5' : 'px-2.5 py-1'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={brasaoSrc}
              alt=""
              onError={() => setBrasaoSrc(seducLogo)}
              className={`${isModal ? 'h-4 w-4' : 'h-3.5 w-3.5'} shrink-0 object-contain`}
            />
            <span
              className={`truncate font-mono font-bold tracking-tight text-[#004A8F] uppercase ${
                isModal ? 'text-[9px]' : 'text-[5.2px]'
              }`}
            >
              SEDUC-PA · GOVERNO DO PARÁ
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-[1px]">
            <span
              className={`font-mono font-semibold text-slate-600 ${
                isModal ? 'text-[8px]' : 'text-[4.5px]'
              }`}
            >
              {lang === 'en' ? 'PAYING AGENT: BANPARÁ' : 'AGENTE PAGADOR: BANPARÁ'}
            </span>
            {!banparaError && (
              <img
                src={resolvePublicAsset('/projects/banpara-logo.png')}
                alt=""
                onError={() => setBanparaError(true)}
                className={`${isModal ? 'h-3' : 'h-2.5'} w-auto object-contain`}
              />
            )}
          </div>
        </div>

        {/* Banner azul-marinho institucional (Demo Simulada) */}
        <div
          className={`bg-gradient-to-r from-[#003B73] to-[#0056A3] text-white ${
            isModal ? 'px-4 pt-2.5 pb-6' : 'px-2.5 pt-1.5 pb-4'
          }`}
        >
          <div
            className={`inline-block rounded-[2px] bg-white/14 px-1.5 py-[1px] font-mono font-semibold tracking-wider text-sky-100 uppercase ${
              isModal ? 'text-[8px]' : 'text-[4.5px]'
            }`}
          >
            {lang === 'en'
              ? 'SIMULATED DEMO · ANONYMIZED DATA (LGPD)'
              : 'DEMO SIMULADA · DADOS ANONIMIZADOS (LGPD)'}
          </div>
          <div
            className={`mt-1 truncate leading-tight font-bold ${
              isModal ? 'text-xs sm:text-sm' : 'text-[7px]'
            }`}
          >
            {lang === 'en'
              ? 'Accountability & Audit — FUNDEF Court Order | Simulated Demo'
              : 'Prestação de Contas e Auditoria — Precatório FUNDEF | Demo Simulada'}
          </div>
        </div>
      </div>

      {/* 4 KPI Cards com tabular-nums */}
      <div
        className={`grid grid-cols-2 gap-1.5 sm:grid-cols-4 ${
          isModal ? '-mt-4 px-4' : '-mt-2.5 gap-1 px-2.5'
        }`}
      >
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-[2px] border border-slate-200 border-b-2 ${kpi.border} bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] ${
              isModal ? 'px-2.5 py-2' : 'px-1.5 py-1'
            }`}
          >
            <div
              className={`truncate font-mono font-semibold tracking-tight text-slate-500 ${
                isModal ? 'text-[7.5px]' : 'text-[4.2px]'
              }`}
            >
              {kpi.label}
            </div>
            <div
              className={`mt-0.5 truncate font-mono leading-none font-bold tabular-nums ${kpi.tone} ${
                isModal ? 'text-[10px] sm:text-[11px]' : 'text-[5.8px]'
              }`}
            >
              {kpi.value}
            </div>
            <div
              className={`mt-0.5 truncate text-slate-500 tabular-nums ${
                isModal ? 'text-[7.5px]' : 'text-[4px]'
              }`}
            >
              {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      {/* 4 Abas simuladas */}
      <div
        className={`grid grid-cols-4 gap-1 border-b border-slate-200 bg-white ${
          isModal ? 'mx-4 mt-2 px-2.5 pt-1.5' : 'mx-2.5 px-1.5 pt-1'
        }`}
      >
        {tabs.map((tab, idx) => (
          <div
            key={tab}
            className={`truncate pb-1 font-mono ${
              isModal ? 'text-[8px]' : 'text-[4.3px]'
            } ${
              idx === 0
                ? 'border-b-2 border-[#004A8F] font-bold text-[#004A8F]'
                : 'text-slate-500'
            }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Resumo Servidores vs. Herdeiros */}
      <div
        className={`rounded-[2px] border border-slate-200 bg-white ${
          isModal ? 'mx-4 my-3 px-3 py-2.5' : 'mx-2.5 mb-2 px-2 py-1.5'
        }`}
      >
        <div className="mb-1 flex items-center justify-between">
          <span className={`font-bold text-[#0F172A] ${isModal ? 'text-[10px]' : 'text-[5.5px]'}`}>
            {lang === 'en' ? 'Beneficiary Distribution (Simulated)' : 'Servidores vs. Herdeiros (Simulado)'}
          </span>
          <span
            className={`font-mono text-slate-500 tabular-nums ${
              isModal ? 'text-[8px]' : 'text-[4.4px]'
            }`}
          >
            {lang === 'en' ? 'Aggregated metrics' : 'Indicadores agregados'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[2px] border border-slate-200 border-l-2 border-l-[#004A8F] bg-slate-50/70 px-2 py-1">
            <div
              className={`flex items-center justify-between font-mono font-bold text-[#004A8F] ${
                isModal ? 'text-[8.5px]' : 'text-[4.5px]'
              }`}
            >
              <span className="truncate">
                {lang === 'en' ? 'STAFF · DIRECT' : 'SERVIDORES · DIRETOS'}
              </span>
              <span className="tabular-nums">97,1%</span>
            </div>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-[1px] bg-slate-200">
              <div className="h-full w-[97%] bg-[#004A8F]" />
            </div>
          </div>

          <div className="rounded-[2px] border border-slate-200 border-l-2 border-l-[#D97706] bg-slate-50/70 px-2 py-1">
            <div
              className={`flex items-center justify-between font-mono font-bold text-[#B45309] ${
                isModal ? 'text-[8.5px]' : 'text-[4.5px]'
              }`}
            >
              <span className="truncate">
                {lang === 'en' ? 'LEGAL HEIRS' : 'HERDEIROS HABILITADOS'}
              </span>
              <span className="tabular-nums">2,9%</span>
            </div>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-[1px] bg-slate-200">
              <div className="h-full w-[14%] bg-[#D97706]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
