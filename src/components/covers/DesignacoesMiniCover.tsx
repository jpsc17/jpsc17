import { useState } from 'react';
import seducLogo from '../../assets/institutions/seduc-pa.png';
import { resolvePublicAsset } from '../../utils/assetUrl';

const NAV_ITEMS = [
  { label: 'VISÃO GERAL', active: true },
  { label: 'MÓDULO ESCOLAR', active: false },
  { label: 'MÓDULO DRE', active: false },
  { label: 'MÓDULO SEDE', active: false },
  { label: 'ADMINISTRAÇÃO', active: false },
];

const SUMMARY_CARDS = [
  { label: 'Total de designações', value: '3.428', accent: '#AB2531' },
  { label: 'Escolar', value: '3.093', accent: '#204B66' },
  { label: 'DRE', value: '185', accent: '#204B66' },
  { label: 'Sede', value: '144', accent: '#204B66' },
  { label: 'Sem classificação', value: '6', accent: '#B89960' },
];

const MODULE_ROWS = [
  { module: 'Escolar', values: '3093 / 2013 / 291', pct: 90, fillPct: 65, gapPct: 9 },
  { module: 'DRE', values: '185 / 15 / 164', pct: 38, fillPct: 14, gapPct: 89 },
  { module: 'Sede', values: '144 / 62 / 92', pct: 32, fillPct: 43, gapPct: 64 },
];

export function DesignacoesMiniCover({
  prefersReduced = false,
}: {
  prefersReduced?: boolean;
}) {
  const [brasaoSrc, setBrasaoSrc] = useState(resolvePublicAsset('/projects/brasao-para.png'));

  return (
    <div
      aria-hidden="true"
      className={`grid h-full w-full grid-cols-[26%_74%] overflow-hidden bg-[#F4F6F9] text-[#1B3045] select-none ${
        prefersReduced
          ? ''
          : 'transition-transform duration-500 ease-out group-hover/cover:scale-[1.03]'
      }`}
    >
      {/* Sidebar escura institucional */}
      <aside className="flex flex-col justify-between bg-[#12263A] px-2 py-2.5 text-[#EAF0F6]">
        <div>
          <div className="flex items-center gap-1.5 border-b-2 border-[#AB2531] pb-1.5">
            <img
              src={brasaoSrc}
              alt=""
              onError={() => setBrasaoSrc(seducLogo)}
              className="h-4 w-4 shrink-0 rounded-[2px] bg-white/95 object-contain p-[1px]"
            />
            <span className="truncate font-mono text-[6.5px] font-bold tracking-tight text-white">
              SEDUC-PA · SAGEP
            </span>
          </div>

          <nav className="mt-2 flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`truncate rounded-[2px] px-1.5 py-[3px] font-mono text-[5.5px] tracking-[0.04em] ${
                  item.active
                    ? 'border-l-2 border-[#AB2531] bg-white/12 font-bold text-white'
                    : 'text-[#B2C7DC]'
                }`}
              >
                {item.label}
              </div>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/10 pt-1 font-mono text-[5px] text-[#B2C7DC]/80">
          Visão geral das designações
        </div>
      </aside>

      {/* Painel principal */}
      <div className="flex min-w-0 flex-col justify-between p-2.5">
        {/* Topo institucional */}
        <div className="flex items-center justify-between gap-1 border-b border-[#DCE2EA] pb-1.5">
          <div className="min-w-0">
            <div className="truncate text-[6px] font-semibold tracking-wide text-[#52697F]">
              Gestão de Pessoas → Gestão de Designações
            </div>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="inline-block rounded-full bg-[#E8F4EC] px-1.5 py-[1px] font-mono text-[5px] font-semibold text-[#276241]">
                Base conectada · Competência 2026
              </span>
            </div>
          </div>
          <img
            src={brasaoSrc}
            alt=""
            onError={() => setBrasaoSrc(seducLogo)}
            className="h-4 w-4 shrink-0 object-contain opacity-90"
          />
        </div>

        {/* 01 Quadro geral */}
        <div className="my-1.5">
          <div className="mb-1 flex items-center justify-between">
            <span className="font-mono text-[5.5px] font-bold tracking-[0.08em] text-[#9B2431] uppercase">
              01 Quadro geral
            </span>
            <span className="font-mono text-[5px] text-[#68758A]">Visão consolidada</span>
          </div>

          <div className="grid grid-cols-5 gap-1">
            {SUMMARY_CARDS.map((card) => (
              <div
                key={card.label}
                style={{ borderTopColor: card.accent }}
                className="rounded-[2px] border border-[#E1E6EC] border-t-2 bg-white px-1 py-1 shadow-[0_1px_2px_rgba(18,38,58,0.04)]"
              >
                <div className="truncate text-[4.8px] leading-tight text-[#68758A]">
                  {card.label}
                </div>
                <div className="mt-0.5 font-mono text-[8.5px] leading-none font-bold text-[#1B3045] tabular-nums">
                  {card.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Linha inferior: Comparativo por módulo + Gráficos horizontais */}
        <div className="grid grid-cols-[54%_44%] gap-[2%]">
          <div className="rounded-[2px] border border-[#DFE5ED] bg-white p-1.5">
            <div className="mb-1 truncate text-[6px] font-bold text-[#1B3045]">
              Comparativo por módulo
            </div>
            <div className="divide-y divide-[#EDF0F4] font-mono text-[5.2px] tabular-nums">
              {MODULE_ROWS.map((row) => (
                <div key={row.module} className="flex items-center justify-between py-[2.5px]">
                  <span className="font-semibold text-[#344B63]">{row.module}</span>
                  <span className="text-[#175676]">{row.values}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[2px] border border-[#DFE5ED] bg-white p-1.5">
            <div className="mb-1 truncate text-[6px] font-bold text-[#1B3045]">
              Distribuição & Saldos
            </div>
            <div className="flex flex-col gap-1.5">
              {MODULE_ROWS.map((row) => (
                <div key={row.module} className="flex flex-col gap-[2px]">
                  <div className="flex justify-between font-mono text-[4.8px] text-[#62748A]">
                    <span>{row.module}</span>
                    <span>{row.pct}%</span>
                  </div>
                  <div className="flex h-1.5 w-full overflow-hidden rounded-[1px] bg-[#EDF3F8]">
                    <div style={{ width: `${row.fillPct}%` }} className="bg-[#204B66]" />
                    <div style={{ width: `${row.gapPct}%` }} className="bg-[#AB2531]/80" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
