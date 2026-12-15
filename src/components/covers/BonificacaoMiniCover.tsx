import { useState } from 'react';
import seducLogo from '../../assets/institutions/seduc-pa.png';
import { resolvePublicAsset } from '../../utils/assetUrl';

const MAIN_KPIS = [
  { label: 'TOTAL DE ESCOLAS', value: '972', sub: '100% rede estadual', tone: 'text-[#1D1D1B]' },
  {
    label: 'ESCOLAS / ETAPAS PUBLICADAS',
    value: '895',
    sub: '92,08%',
    tone: 'text-[#15803D]',
  },
  {
    label: 'NÃO PUBLICADAS',
    value: '77',
    sub: '7,92%',
    tone: 'text-[#B45309]',
  },
  { label: 'BÔNUS EJA E AEE', value: '924', sub: 'Modalidades', tone: 'text-[#A71B2B]' },
];

const ANALYTICAL_STRIP = [
  { label: '14º Salário', value: '285' },
  { label: '15º Salário', value: '620' },
  { label: 'Fluxo > 0', value: '265' },
  { label: 'FM = 0,0', value: '103' },
];

const TABLE_PREVIEW = [
  { unit: '150••••1 · Unidade Reg. Guajará', stage: 'Ens. Médio', doc: '3,50', cap: '3,5x' },
  { unit: '150••••4 · Unidade Reg. Tocantins', stage: 'Fund. II', doc: '3,25', cap: '3,5x' },
];

export function BonificacaoMiniCover({
  prefersReduced = false,
}: {
  prefersReduced?: boolean;
}) {
  const [brasaoSrc, setBrasaoSrc] = useState(resolvePublicAsset('/projects/brasao-para.png'));

  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-full flex-col justify-between overflow-hidden bg-[#F6F6F6] text-[#1D1D1B] select-none ${
        prefersReduced
          ? ''
          : 'transition-transform duration-500 ease-out group-hover/cover:scale-[1.03]'
      }`}
    >
      {/* Barra superior Governo + Cabeçalho oficial SEDUC */}
      <div>
        <div className="flex items-center justify-between bg-[#A71B2B] px-2.5 py-1 text-white">
          <span className="font-mono text-[5.5px] font-semibold tracking-wider uppercase">
            Governo do Estado do Pará · SEDUC / SAGEP
          </span>
          <span className="rounded-[2px] bg-white/18 px-1.5 py-[1px] font-mono text-[5px] font-semibold">
            Exercício 2025 (SEDUC / SECTET)
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-2.5 py-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={brasaoSrc}
              alt=""
              onError={() => setBrasaoSrc(seducLogo)}
              className="h-4 w-4 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <div className="truncate text-[6.5px] leading-tight font-bold text-[#1D1D1B]">
                Resultados &amp; Bonificação Escolar
              </div>
              <div className="truncate text-[4.8px] text-[#6C757D]">
                12 Regiões de Integração · Apuração anual
              </div>
            </div>
          </div>

          {/* Busca + filtros */}
          <div className="flex items-center gap-1 shrink-0">
            <div className="rounded-[2px] border border-[#E2E8F0] bg-[#F8F9FA] px-1.5 py-[2px] font-mono text-[4.8px] text-[#6C757D]">
              INEP / Escola...
            </div>
            <div className="rounded-[2px] border border-[#E2E8F0] bg-white px-1 py-[2px] font-mono text-[4.8px] text-[#1D1D1B]">
              DRE ▾
            </div>
            <div className="rounded-[2px] border border-[#E2E8F0] bg-white px-1 py-[2px] font-mono text-[4.8px] text-[#1D1D1B]">
              Etapa ▾
            </div>
          </div>
        </div>
      </div>

      {/* KPIs Principais + Faixa Analítica */}
      <div className="flex flex-col gap-1.5 px-2.5">
        <div className="grid grid-cols-4 gap-1">
          {MAIN_KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[2px] border border-[#E2E8F0] border-t-2 border-t-[#A71B2B] bg-white px-1.5 py-1"
            >
              <div className="truncate text-[4.5px] font-semibold tracking-tight text-[#6C757D]">
                {kpi.label}
              </div>
              <div className="mt-0.5 flex items-baseline justify-between gap-1">
                <span className={`font-mono text-[8.5px] leading-none font-bold tabular-nums ${kpi.tone}`}>
                  {kpi.value}
                </span>
                <span className={`truncate font-mono text-[4.8px] font-semibold tabular-nums ${kpi.tone}`}>
                  {kpi.sub}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-1 rounded-[2px] border border-[#E2E8F0] bg-white px-1.5 py-1">
          {ANALYTICAL_STRIP.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-1 border-r border-[#E2E8F0] pr-1 last:border-r-0 last:pr-0">
              <span className="truncate text-[4.8px] text-[#6C757D]">{item.label}</span>
              <span className="font-mono text-[5.5px] font-bold text-[#1D1D1B] tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Prévia da tabela com colunas reais e teto 3,5x */}
      <div className="mx-2.5 mb-2 overflow-hidden rounded-[2px] border border-[#E2E8F0] bg-white">
        <div className="grid grid-cols-[50%_20%_15%_15%] bg-[#F8F9FA] px-1.5 py-[2.5px] font-mono text-[4.8px] font-semibold text-[#6C757D]">
          <span>INEP / Escola</span>
          <span>Etapa</span>
          <span className="text-right">Fator Doc.</span>
          <span className="text-right">Teto</span>
        </div>
        <div className="divide-y divide-[#EDF0F4]">
          {TABLE_PREVIEW.map((row) => (
            <div
              key={row.unit}
              className="grid grid-cols-[50%_20%_15%_15%] items-center px-1.5 py-[3px] text-[5px]"
            >
              <span className="truncate font-medium text-[#1D1D1B]">{row.unit}</span>
              <span className="truncate text-[#6C757D]">{row.stage}</span>
              <span className="text-right font-mono font-semibold text-[#15803D] tabular-nums">
                {row.doc}
              </span>
              <span className="flex justify-end">
                <span className="rounded-[2px] bg-[#FEF3C7] px-1 font-mono text-[4.6px] font-bold text-[#92400E]">
                  {row.cap}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
