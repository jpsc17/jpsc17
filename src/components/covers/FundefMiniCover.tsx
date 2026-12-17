import { useState } from 'react';
import seducLogo from '../../assets/institutions/seduc-pa.png';
import { useLanguage } from '../../context/LanguageContext';
import { resolvePublicAsset } from '../../utils/assetUrl';

const KPI_CARDS_PT = [
  {
    label: 'TOTAL LEVANTADO',
    value: 'R$ 1.347.822.368,34',
    sub: '77.910 registros Banpará',
    border: 'border-b-[#004A8F]',
    tone: 'text-[#0F172A]',
  },
  {
    label: 'TOTAL PAGO CONFIRMADO',
    value: 'R$ 1.346.432.386,23',
    sub: '77.826 efetivados (99,90%)',
    border: 'border-b-[#15803D]',
    tone: 'text-[#004A8F]',
  },
  {
    label: 'AGUARDANDO REVISÃO',
    value: 'R$ 1.389.982,11',
    sub: '84 registros · fora do pago',
    border: 'border-b-[#DC2626]',
    tone: 'text-[#DC2626]',
  },
  {
    label: 'PESSOAS BENEFICIADAS',
    value: '26.360 CPFs',
    sub: 'Servidores e herdeiros',
    border: 'border-b-[#0F172A]',
    tone: 'text-[#0F172A]',
  },
];

const KPI_CARDS_EN = [
  {
    label: 'TOTAL RAISED',
    value: 'R$ 1,347,822,368.34',
    sub: '77,910 Banpará records',
    border: 'border-b-[#004A8F]',
    tone: 'text-[#0F172A]',
  },
  {
    label: 'CONFIRMED PAID',
    value: 'R$ 1,346,432,386.23',
    sub: '77,826 settled (99.90%)',
    border: 'border-b-[#15803D]',
    tone: 'text-[#004A8F]',
  },
  {
    label: 'PENDING REVIEW',
    value: 'R$ 1,389,982.11',
    sub: '84 records · excluded',
    border: 'border-b-[#DC2626]',
    tone: 'text-[#DC2626]',
  },
  {
    label: 'BENEFICIARIES',
    value: '26,360 CPFs',
    sub: 'Staff & legal heirs',
    border: 'border-b-[#0F172A]',
    tone: 'text-[#0F172A]',
  },
];

const TABS_PT = [
  '1. Resumo Geral',
  '2. Beneficiários & Folhas',
  '3. Revisão (84)',
  '4. Consulta CPF (77.910)',
];

const TABS_EN = [
  '1. Overview',
  '2. Beneficiaries & Payroll',
  '3. Review (84)',
  '4. CPF Lookup (77,910)',
];

export function FundefMiniCover({
  prefersReduced = false,
}: {
  prefersReduced?: boolean;
}) {
  const { lang } = useLanguage();
  const [brasaoSrc, setBrasaoSrc] = useState(resolvePublicAsset('/projects/brasao-para.png'));
  const [banparaError, setBanparaError] = useState(false);

  const kpis = lang === 'en' ? KPI_CARDS_EN : KPI_CARDS_PT;
  const tabs = lang === 'en' ? TABS_EN : TABS_PT;

  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4F6F9] text-[#0F172A] select-none ${
        prefersReduced
          ? ''
          : 'transition-transform duration-500 ease-out group-hover/cover:scale-[1.03]'
      }`}
    >
      {/* Topo institucional SEDUC-PA & Banpará */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-2.5 py-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={brasaoSrc}
              alt=""
              onError={() => setBrasaoSrc(seducLogo)}
              className="h-3.5 w-3.5 shrink-0 object-contain"
            />
            <span className="truncate font-mono text-[5.2px] font-bold tracking-tight text-[#004A8F] uppercase">
              SEDUC-PA · GOVERNO DO PARÁ
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-[1px]">
            <span className="font-mono text-[4.5px] font-semibold text-slate-600">
              {lang === 'en' ? 'PAYING AGENT: BANPARÁ (037)' : 'AGENTE PAGADOR: BANPARÁ (037)'}
            </span>
            {!banparaError && (
              <img
                src={resolvePublicAsset('/projects/banpara-logo.png')}
                alt=""
                onError={() => setBanparaError(true)}
                className="h-2.5 w-auto object-contain"
              />
            )}
          </div>
        </div>

        {/* Banner azul oficial + título FUNDEF */}
        <div className="bg-gradient-to-r from-[#003B73] to-[#0056A3] px-2.5 pt-1.5 pb-4 text-white">
          <div className="inline-block rounded-[2px] bg-white/12 px-1.5 py-[1px] font-mono text-[4.5px] font-semibold tracking-wider text-sky-100 uppercase">
            {lang === 'en'
              ? '49 OFFICIAL BANPARÁ REPORTS · 2024 – 2026'
              : '49 RELATÓRIOS OFICIAIS DO BANPARÁ · 2024 – 2026'}
          </div>
          <div className="mt-1 truncate text-[7.5px] leading-tight font-bold">
            {lang === 'en'
              ? 'Accountability & Audit — FUNDEF Court Order'
              : 'Prestação de Contas e Auditoria — Precatório FUNDEF'}
          </div>
        </div>
      </div>

      {/* 4 KPI Cards sobrepostos com tabular-nums */}
      <div className="-mt-2.5 grid grid-cols-4 gap-1 px-2.5">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-[2px] border border-slate-200 border-b-2 ${kpi.border} bg-white px-1.5 py-1 shadow-[0_1px_3px_rgba(15,23,42,0.06)]`}
          >
            <div className="truncate font-mono text-[4.2px] font-semibold tracking-tight text-slate-500">
              {kpi.label}
            </div>
            <div className={`mt-0.5 truncate font-mono text-[6px] leading-none font-bold tabular-nums ${kpi.tone}`}>
              {kpi.value}
            </div>
            <div className="mt-0.5 truncate text-[4px] text-slate-500 tabular-nums">
              {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      {/* 4 Abas de navegação */}
      <div className="mx-2.5 grid grid-cols-4 gap-1 border-b border-slate-200 bg-white px-1.5 pt-1">
        {tabs.map((tab, idx) => (
          <div
            key={tab}
            className={`truncate pb-1 font-mono text-[4.5px] ${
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
      <div className="mx-2.5 mb-2 rounded-[2px] border border-slate-200 bg-white px-2 py-1.5">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[5.5px] font-bold text-[#0F172A]">
            {lang === 'en' ? 'Who received the payments?' : 'Quem recebeu os pagamentos?'}
          </span>
          <span className="font-mono text-[4.4px] text-slate-500 tabular-nums">
            {lang === 'en' ? '49 payrolls reconciled' : '49 folhas conciliadas'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-[2px] border border-slate-200 border-l-2 border-l-[#004A8F] bg-slate-50/70 px-1.5 py-1">
            <div className="flex items-center justify-between font-mono text-[4.5px] font-bold text-[#004A8F]">
              <span className="truncate">
                {lang === 'en' ? 'STAFF · DIRECT' : 'SERVIDORES · DIRETOS'}
              </span>
              <span className="tabular-nums">97,1%</span>
            </div>
            <div className="mt-0.5 h-1 w-full overflow-hidden rounded-[1px] bg-slate-200">
              <div className="h-full w-[97%] bg-[#004A8F]" />
            </div>
          </div>

          <div className="rounded-[2px] border border-slate-200 border-l-2 border-l-[#D97706] bg-slate-50/70 px-1.5 py-1">
            <div className="flex items-center justify-between font-mono text-[4.5px] font-bold text-[#B45309]">
              <span className="truncate">
                {lang === 'en' ? 'LEGAL HEIRS' : 'HERDEIROS HABILITADOS'}
              </span>
              <span className="tabular-nums">2,9%</span>
            </div>
            <div className="mt-0.5 h-1 w-full overflow-hidden rounded-[1px] bg-slate-200">
              <div className="h-full w-[14%] bg-[#D97706]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
