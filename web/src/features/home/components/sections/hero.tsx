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
import { CherryStudio } from '@lobehub/icons'
import { Link } from '@tanstack/react-router'
import { BookOpen, KeyRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useStatus } from '@/hooks/use-status'
import { useSystemConfig } from '@/hooks/use-system-config'
import { BRAND_DOCS_URL, DEFAULT_SYSTEM_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

import { GateDiagram } from '../gate-diagram'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const { systemName } = useSystemConfig()
  const displayName = systemName || DEFAULT_SYSTEM_NAME
  const docsUrl = (status?.docs_link as string | undefined) || BRAND_DOCS_URL
  const isExternalDocs = docsUrl.startsWith('http')

  const docsButton = isExternalDocs ? (
    <Button
      variant='outline'
      className='h-10 rounded-lg px-4 text-sm font-medium'
      render={<a href={docsUrl} target='_blank' rel='noopener noreferrer' />}
    >
      <BookOpen aria-hidden='true' className='size-4' />
      <span>{t('Docs')}</span>
    </Button>
  ) : (
    <Button
      variant='outline'
      className='h-10 rounded-lg px-4 text-sm font-medium'
      render={<Link to={docsUrl} />}
    >
      <BookOpen aria-hidden='true' className='size-4' />
      <span>{t('Docs')}</span>
    </Button>
  )

  return (
    <section
      className={cn(
        'relative z-10 px-6 pt-24 pb-12 md:pt-32 md:pb-16',
        props.className
      )}
    >
      <div className='mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10'>
        {/* Left column: factual title, concise description, direct utility actions */}
        <div className='flex flex-col items-start text-left lg:col-span-6'>
          <h1 className='font-display text-foreground text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance'>
            {t('{{systemName}} AI Gateway', { systemName: displayName })}
          </h1>

          <p className='text-muted-foreground mt-4 max-w-[48ch] text-base leading-relaxed'>
            {t(
              'One base URL and API key for OpenAI, Claude, Gemini, and other models configured for your team.'
            )}
          </p>

          <div className='mt-7 flex flex-wrap items-center gap-2.5'>
            {props.isAuthenticated ? (
              <>
                <Button
                  className='h-10 rounded-lg px-4 text-sm font-medium'
                  render={<Link to='/dashboard' />}
                >
                  {t('Open Console')}
                </Button>
                <Button
                  variant='outline'
                  className='h-10 rounded-lg px-4 text-sm font-medium'
                  render={<Link to='/keys' />}
                >
                  <KeyRound aria-hidden='true' className='size-4' />
                  <span>{t('API Keys')}</span>
                </Button>
                <Button
                  variant='outline'
                  className='h-10 rounded-lg px-4 text-sm font-medium'
                  render={<Link to='/pricing' />}
                >
                  {t('Model Square')}
                </Button>
                {docsButton}
              </>
            ) : (
              <>
                <Button
                  className='h-10 rounded-lg px-4 text-sm font-medium'
                  render={<Link to='/sign-in' />}
                >
                  {t('Sign in')}
                </Button>
                <Button
                  variant='outline'
                  className='h-10 rounded-lg px-4 text-sm font-medium'
                  render={<Link to='/pricing' />}
                >
                  {t('Model Square')}
                </Button>
                {docsButton}
              </>
            )}
          </div>

          <div className='border-border text-muted-foreground mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-4 text-xs'>
            <span>{t('Works with')}</span>
            <a
              href='https://cherry-ai.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-foreground/85 hover:text-foreground focus-visible:ring-ring/50 inline-flex items-center gap-1.5 rounded-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none'
            >
              <CherryStudio.Color
                aria-hidden='true'
                size={16}
                className='shrink-0'
              />
              <span>Cherry Studio</span>
            </a>
            <a
              href='https://ccswitch.io'
              target='_blank'
              rel='noopener noreferrer'
              className='text-foreground/85 hover:text-foreground focus-visible:ring-ring/50 inline-flex items-center gap-1.5 rounded-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none'
            >
              <img
                src='https://ccswitch.io/favicon.png'
                alt=''
                width={16}
                height={16}
                className='size-4 shrink-0 rounded-sm object-contain'
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <span>CC Switch</span>
            </a>
            <span>{t('and any OpenAI-compatible SDK')}</span>
          </div>
        </div>

        {/* Right column: architecture diagram */}
        <div className='w-full lg:col-span-6'>
          <GateDiagram />
        </div>
      </div>
    </section>
  )
}
