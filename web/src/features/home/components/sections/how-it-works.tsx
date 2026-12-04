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
import { useTranslation } from 'react-i18next'

import { CopyButton } from '@/components/copy-button'
import { useStatus } from '@/hooks/use-status'

import { HeroTerminalDemo } from '../hero-terminal-demo'

export function HowItWorks() {
  const { t } = useTranslation()
  const { status } = useStatus()

  let configuredOrigin = ''
  if (
    typeof status?.server_address === 'string' &&
    status.server_address.trim().length > 0
  ) {
    configuredOrigin = status.server_address.trim().replace(/\/+$/, '')
  } else if (typeof window !== 'undefined') {
    configuredOrigin = window.location.origin
  }
  const baseUrl = configuredOrigin ? `${configuredOrigin}/v1` : '/v1'

  const steps = [
    {
      num: '1',
      title: t('Sign in and create an API key'),
      description: t(
        'Generate a scoped key under API Keys for your app, CLI, or editor.'
      ),
    },
    {
      num: '2',
      title: t('Set the base URL'),
      description: t(
        'Point your client or SDK to the gateway endpoint shown above.'
      ),
    },
    {
      num: '3',
      title: t('Pick a model'),
      description: t(
        'Check available models and active channels in Model Square.'
      ),
    },
  ]

  return (
    <section className='border-border relative z-10 border-t px-6 py-14 md:py-20'>
      <div className='mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10'>
        <div className='lg:col-span-5'>
          <h2 className='font-display text-foreground text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl'>
            {t('Quick connect')}
          </h2>

          <div className='border-border bg-card mt-6 flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5'>
            <div className='min-w-0'>
              <p className='text-muted-foreground text-xs'>{t('Base URL')}</p>
              <code className='text-foreground block truncate font-mono text-sm'>
                {baseUrl}
              </code>
            </div>
            <CopyButton
              value={baseUrl}
              size='icon'
              variant='ghost'
              aria-label={t('Copy base URL')}
            />
          </div>

          <ol className='mt-8 space-y-6'>
            {steps.map((step) => (
              <li key={step.num} className='flex items-start gap-3.5'>
                <span className='border-brand/40 bg-brand/10 text-brand font-display mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums'>
                  {step.num}
                </span>
                <div>
                  <h3 className='text-foreground text-sm font-semibold'>
                    {step.title}
                  </h3>
                  <p className='text-muted-foreground mt-1 max-w-[40ch] text-sm leading-relaxed'>
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className='w-full lg:col-span-7'>
          <HeroTerminalDemo />
        </div>
      </div>
    </section>
  )
}
