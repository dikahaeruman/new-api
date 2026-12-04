/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Claude, DeepSeek, Gemini, OpenAI, Qwen } from '@lobehub/icons'
import { useTranslation } from 'react-i18next'

import { useSystemConfig } from '@/hooks/use-system-config'
import { DEFAULT_SYSTEM_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface GateDiagramProps {
  className?: string
}

const INBOUND_PATHS = [
  { id: 'in-top', d: 'M 106 72 C 164 72, 174 148, 212 154', delay: '0.12s' },
  { id: 'in-mid', d: 'M 106 164 L 212 164', delay: '0.24s' },
  { id: 'in-bot', d: 'M 106 256 C 164 256, 174 180, 212 174', delay: '0.36s' },
] as const

const OUTBOUND_PATHS = [
  { id: 'out-1', d: 'M 332 150 C 370 150, 380 44, 428 44', delay: '0.72s' },
  { id: 'out-2', d: 'M 332 157 C 372 157, 384 94, 428 94', delay: '0.80s' },
  { id: 'out-3', d: 'M 332 164 C 376 164, 386 144, 428 144', delay: '0.88s' },
  { id: 'out-4', d: 'M 332 169 C 376 169, 386 194, 428 194', delay: '0.96s' },
  { id: 'out-5', d: 'M 332 175 C 372 175, 384 244, 428 244', delay: '1.04s' },
  { id: 'out-6', d: 'M 332 181 C 370 181, 380 294, 428 294', delay: '1.12s' },
] as const

export function GateDiagram(props: GateDiagramProps) {
  const { t } = useTranslation()
  const { systemName } = useSystemConfig()
  const displayName = systemName || DEFAULT_SYSTEM_NAME

  const clients = [t('Your app'), 'OpenAI SDK', 'CLI']

  const providers = [
    { name: 'OpenAI', icon: <OpenAI size={16} className='shrink-0' /> },
    { name: 'Claude', icon: <Claude.Color size={16} className='shrink-0' /> },
    { name: 'Gemini', icon: <Gemini.Color size={16} className='shrink-0' /> },
    {
      name: 'DeepSeek',
      icon: <DeepSeek.Color size={16} className='shrink-0' />,
    },
    { name: 'Qwen', icon: <Qwen.Color size={16} className='shrink-0' /> },
  ]

  return (
    <div
      role='img'
      aria-label={t(
        'Requests from your apps pass through {{systemName}} to AI providers',
        { systemName: displayName }
      )}
      className={cn(
        'border-border bg-card relative w-full overflow-hidden rounded-2xl border p-5 sm:p-6',
        props.className
      )}
    >
      {/* Desktop & tablet horizontal gate architecture */}
      <div className='relative hidden h-[332px] w-full sm:block'>
        <svg
          aria-hidden='true'
          viewBox='0 0 544 332'
          fill='none'
          className='pointer-events-none absolute inset-0 h-full w-full'
          preserveAspectRatio='xMidYMid meet'
        >
          {/* Base hairline tracks */}
          {INBOUND_PATHS.map((p) => (
            <path
              key={`${p.id}-base`}
              d={p.d}
              stroke='var(--border)'
              strokeWidth='1.25'
            />
          ))}
          {OUTBOUND_PATHS.map((p) => (
            <path
              key={`${p.id}-base`}
              d={p.d}
              stroke='var(--border)'
              strokeWidth='1.25'
            />
          ))}

          {/* Single orchestrated copper signal on load */}
          {INBOUND_PATHS.map((p) => (
            <path
              key={p.id}
              d={p.d}
              pathLength={100}
              stroke='var(--brand)'
              strokeOpacity='0.85'
              strokeWidth='1.5'
              strokeLinecap='round'
              className='gate-signal-in'
              style={{ animationDelay: p.delay }}
            />
          ))}
          {OUTBOUND_PATHS.map((p) => (
            <path
              key={p.id}
              d={p.d}
              pathLength={100}
              stroke='var(--brand)'
              strokeOpacity='0.75'
              strokeWidth='1.5'
              strokeLinecap='round'
              className='gate-signal-out'
              style={{ animationDelay: p.delay }}
            />
          ))}

          {/* Central gate frame & torii mark */}
          <rect
            x='212'
            y='104'
            width='120'
            height='120'
            rx='20'
            fill='#0F0E0D'
            stroke='var(--border)'
            strokeWidth='1.25'
          />
          <g
            fill='#E06D44'
            transform='translate(272 164) scale(0.145) translate(-512 -427)'
          >
            <path d='M240 230Q512 262 784 230C778 270 752 295 712 295H312C272 295 246 270 240 230Z' />
            <path d='M290 313H734C732 340 715 360 690 360H334C309 360 292 340 290 313Z' />
            <path d='M488 360H536V434.8A62 62 0 0 0 488 434.8Z' />
            <circle
              cx='512'
              cy='492'
              r='48'
              fill='#EE845D'
              className='gate-orb-pulse'
            />
            <path d='M352 380H406V625H326V598H352Z' />
            <path d='M620 380H674V598H700V625H620Z' />
          </g>
        </svg>

        {/* Left column: clients */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-y-0 left-0 flex w-[20%] flex-col justify-between py-[54px]'
        >
          {clients.map((label) => (
            <div
              key={label}
              className='border-border bg-background text-foreground flex h-9 items-center justify-center rounded-lg border px-2.5 text-xs font-medium'
            >
              <span className='truncate'>{label}</span>
            </div>
          ))}
        </div>

        {/* Center label beneath gate */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 bottom-7 flex justify-center'
        >
          <span className='font-display text-muted-foreground text-xs font-medium tracking-tight'>
            {displayName}
          </span>
        </div>

        {/* Right column: upstream providers */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-y-0 right-0 flex w-[23%] flex-col justify-between py-[26px]'
        >
          {providers.map((provider) => (
            <div
              key={provider.name}
              className='border-border bg-background text-foreground flex h-9 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium'
            >
              {provider.icon}
              <span className='truncate'>{provider.name}</span>
            </div>
          ))}
          <div className='border-border/80 bg-muted/60 text-muted-foreground flex h-9 items-center justify-center rounded-lg border border-dashed px-2.5 text-xs font-medium'>
            {t('40+ more')}
          </div>
        </div>
      </div>

      {/* Mobile stacked vertical flow */}
      <div
        aria-hidden='true'
        className='flex flex-col items-center gap-4 sm:hidden'
      >
        <div className='flex w-full flex-wrap justify-center gap-2'>
          {clients.map((label) => (
            <span
              key={label}
              className='border-border bg-background text-foreground rounded-lg border px-3 py-1.5 text-xs font-medium'
            >
              {label}
            </span>
          ))}
        </div>

        <div className='bg-brand/60 h-5 w-px' />

        <div className='border-border flex items-center gap-2.5 rounded-xl border bg-[#0F0E0D] px-4 py-2.5 text-[#F5F2EE]'>
          <svg
            viewBox='222 137 580 580'
            className='size-6 shrink-0'
            fill='#E06D44'
          >
            <path d='M240 230Q512 262 784 230C778 270 752 295 712 295H312C272 295 246 270 240 230Z' />
            <path d='M290 313H734C732 340 715 360 690 360H334C309 360 292 340 290 313Z' />
            <path d='M488 360H536V434.8A62 62 0 0 0 488 434.8Z' />
            <circle cx='512' cy='492' r='48' fill='#EE845D' />
            <path d='M352 380H406V625H326V598H352Z' />
            <path d='M620 380H674V598H700V625H620Z' />
          </svg>
          <span className='font-display text-sm font-semibold'>
            {displayName}
          </span>
        </div>

        <div className='bg-brand/60 h-5 w-px' />

        <div className='grid w-full grid-cols-2 gap-2'>
          {providers.map((provider) => (
            <div
              key={provider.name}
              className='border-border bg-background text-foreground flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium'
            >
              {provider.icon}
              <span className='truncate'>{provider.name}</span>
            </div>
          ))}
          <div className='border-border/80 bg-muted/60 text-muted-foreground flex items-center justify-center rounded-lg border border-dashed px-2.5 py-2 text-xs font-medium'>
            {t('40+ more')}
          </div>
        </div>
      </div>
    </div>
  )
}
