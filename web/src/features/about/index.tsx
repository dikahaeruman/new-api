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
import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { BookOpen, ExternalLink, LayoutGrid } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { Footer } from '@/components/layout/components/footer'
import { RichContent } from '@/components/rich-content'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useStatus } from '@/hooks/use-status'
import { useSystemConfig } from '@/hooks/use-system-config'
import {
  BRAND_DOCS_URL,
  BRAND_REPO_URL,
  DEFAULT_LOGO,
  DEFAULT_SYSTEM_NAME,
} from '@/lib/constants'
import { isHttpUrl, isLikelyHtml } from '@/lib/content-format'
import { requireServerSuccess } from '@/lib/server-error-message'

import { getAboutContent } from './api'

const UPSTREAM_REPO_URL = 'https://github.com/QuantumNous/new-api'
const ONE_API_REPO_URL = 'https://github.com/songquanpeng/one-api'

function DefaultAboutContent() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const { systemName, logo } = useSystemConfig()
  const displayName = systemName || DEFAULT_SYSTEM_NAME
  const displayLogo = logo || DEFAULT_LOGO
  const version = typeof status?.version === 'string' ? status.version : ''
  const docsUrl = (status?.docs_link as string | undefined) || BRAND_DOCS_URL
  const isExternalDocs = docsUrl.startsWith('http')
  const currentYear = new Date().getFullYear()

  const thirdPartyNotices = [
    {
      name: 'AWS SDK for Go & smithy-go',
      license: 'Apache-2.0',
      notice:
        'Copyright 2015 Amazon.com, Inc. or its affiliates. Copyright 2014-2015 Stripe, Inc.',
    },
    {
      name: 'otp (github.com/pquerna/otp)',
      license: 'Apache-2.0',
      notice: 'Copyright (c) 2014, Paul Querna (http://paul.querna.org/).',
    },
    {
      name: 'Outfit, Public Sans & Lora (@fontsource-variable/*)',
      license: 'OFL-1.1',
      notice: 'Licensed under the SIL Open Font License 1.1.',
    },
  ]

  return (
    <div className='mx-auto max-w-4xl px-6 pt-24 pb-20 md:pt-32'>
      {/* Product overview */}
      <div className='border-border border-b pb-8'>
        <div className='flex items-center gap-3.5'>
          <img
            src={displayLogo}
            alt={displayName}
            width={44}
            height={44}
            className='size-11 rounded-xl object-contain'
          />
          <div>
            <div className='flex flex-wrap items-center gap-2.5'>
              <h1 className='font-display text-foreground text-3xl font-semibold tracking-[-0.025em]'>
                {t('About {{systemName}}', { systemName: displayName })}
              </h1>
              {version ? (
                <span className='border-border bg-muted text-muted-foreground rounded-md border px-2 py-0.5 font-mono text-xs'>
                  {version}
                </span>
              ) : null}
            </div>
            <p className='text-muted-foreground mt-1 text-sm'>
              {t('{{systemName}} AI Gateway', { systemName: displayName })}
            </p>
          </div>
        </div>

        <p className='text-muted-foreground mt-5 max-w-[64ch] text-base leading-relaxed'>
          {t(
            'Internal AI API gateway providing a single base URL and key management for OpenAI, Claude, Gemini, and other configured providers.'
          )}
        </p>

        <div className='mt-6 flex flex-wrap items-center gap-2.5'>
          {isExternalDocs ? (
            <Button
              variant='outline'
              className='h-9 rounded-lg px-3.5 text-sm'
              render={
                <a href={docsUrl} target='_blank' rel='noopener noreferrer' />
              }
            >
              <BookOpen aria-hidden='true' className='size-4' />
              <span>{t('Docs')}</span>
            </Button>
          ) : (
            <Button
              variant='outline'
              className='h-9 rounded-lg px-3.5 text-sm'
              render={<Link to={docsUrl} />}
            >
              <BookOpen aria-hidden='true' className='size-4' />
              <span>{t('Docs')}</span>
            </Button>
          )}
          <Button
            variant='outline'
            className='h-9 rounded-lg px-3.5 text-sm'
            render={<Link to='/pricing' />}
          >
            <LayoutGrid aria-hidden='true' className='size-4' />
            <span>{t('Model Square')}</span>
          </Button>
        </div>
      </div>

      {/* Legal & License sections */}
      <div className='mt-10 space-y-8'>
        {/* License & Corresponding Source (AGPLv3 §5, §13) */}
        <section className='border-border bg-card space-y-4 rounded-xl border p-6'>
          <h2 className='font-display text-foreground text-lg font-semibold tracking-tight'>
            {t('License & Source Code')}
          </h2>
          <p className='text-muted-foreground text-sm leading-relaxed'>
            {t(
              '{{systemName}} is free and open-source software licensed under the GNU Affero General Public License v3.0 (AGPLv3) with Section 7 additional terms. Users interacting with this modified version over a network have the right to obtain the complete corresponding source code.',
              { systemName: displayName }
            )}
          </p>
          <dl className='grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-[170px_1fr]'>
            <dt className='text-muted-foreground font-medium'>
              {t('Corresponding Source')}
            </dt>
            <dd>
              <a
                href={BRAND_REPO_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='text-brand inline-flex items-center gap-1 break-all hover:underline'
              >
                <span>{BRAND_REPO_URL}</span>
                <ExternalLink aria-hidden='true' className='size-3.5 shrink-0' />
              </a>
            </dd>
            <dt className='text-muted-foreground font-medium'>
              {t('License Terms')}
            </dt>
            <dd className='flex flex-wrap gap-x-4 gap-y-1'>
              <a
                href={`${BRAND_REPO_URL}/blob/main/LICENSE`}
                target='_blank'
                rel='noopener noreferrer'
                className='text-brand hover:underline'
              >
                {t('AGPL v3.0 License')}
              </a>
              <a
                href={`${BRAND_REPO_URL}/blob/main/NOTICE`}
                target='_blank'
                rel='noopener noreferrer'
                className='text-brand hover:underline'
              >
                NOTICE
              </a>
              <a
                href={`${BRAND_REPO_URL}/blob/main/THIRD-PARTY-LICENSES.md`}
                target='_blank'
                rel='noopener noreferrer'
                className='text-brand hover:underline'
              >
                {t('Third-Party Licenses')}
              </a>
            </dd>
          </dl>
        </section>

        {/* Upstream Origin & AGPLv3 §7 Attribution */}
        <section className='border-border bg-card space-y-4 rounded-xl border p-6'>
          <h2 className='font-display text-foreground text-lg font-semibold tracking-tight'>
            {t('Upstream Attribution & Modifications')}
          </h2>

          {/* Verbatim legal notice required by NOTICE (AGPLv3 Section 7(b)) */}
          <blockquote className='border-brand/60 bg-muted/40 text-foreground rounded-r-lg border-l-2 px-4 py-3 text-sm font-medium'>
            Frontend design and development by New API contributors.
          </blockquote>

          <p className='text-muted-foreground text-sm leading-relaxed'>
            {t(
              '{{systemName}} (Copyright © 2026 Andhika H. Santoso) is a modified fork of New API, originally based on One API. Modifications include Torana visual branding, color theme, internal landing page, in-app user documentation, default settings, and packaging.',
              { systemName: displayName }
            )}
          </p>

          <ul className='text-muted-foreground space-y-2 text-sm'>
            <li>
              <a
                href={UPSTREAM_REPO_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='text-brand font-medium hover:underline'
              >
                New API ({UPSTREAM_REPO_URL})
              </a>{' '}
              — Copyright © 2023-{currentYear}{' '}
              <a
                href='https://github.com/QuantumNous'
                target='_blank'
                rel='noopener noreferrer'
                className='text-foreground hover:underline'
              >
                QuantumNous
              </a>{' '}
              {t('and contributors')}
            </li>
            <li>
              <a
                href={ONE_API_REPO_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='text-brand font-medium hover:underline'
              >
                One API ({ONE_API_REPO_URL})
              </a>{' '}
              — Copyright © 2023{' '}
              <a
                href='https://github.com/songquanpeng'
                target='_blank'
                rel='noopener noreferrer'
                className='text-foreground hover:underline'
              >
                JustSong
              </a>
            </li>
          </ul>
        </section>

        {/* Third-Party Notices */}
        <section className='border-border bg-card space-y-4 rounded-xl border p-6'>
          <div className='flex flex-wrap items-baseline justify-between gap-2'>
            <h2 className='font-display text-foreground text-lg font-semibold tracking-tight'>
              {t('Third-Party Notices')}
            </h2>
            <a
              href={`${BRAND_REPO_URL}/blob/main/THIRD-PARTY-LICENSES.md`}
              target='_blank'
              rel='noopener noreferrer'
              className='text-brand text-xs font-medium hover:underline'
            >
              {t('View full inventory')}
            </a>
          </div>
          <p className='text-muted-foreground text-sm leading-relaxed'>
            {t(
              'This software includes third-party open-source components governed by their respective licenses (MIT, Apache-2.0, BSD, MPL-2.0, and OFL-1.1). Required upstream notices are reproduced below:'
            )}
          </p>
          <div className='divide-border border-border divide-y rounded-lg border'>
            {thirdPartyNotices.map((item) => (
              <div key={item.name} className='p-3.5 text-sm'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <span className='text-foreground font-medium'>
                    {item.name}
                  </span>
                  <span className='border-border bg-muted text-muted-foreground rounded border px-1.5 py-0.5 font-mono text-[11px]'>
                    {item.license}
                  </span>
                </div>
                <p className='text-muted-foreground mt-1 text-xs'>
                  {item.notice}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: async () => requireServerSuccess(await getAboutContent()),
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isHttpUrl(rawContent)
  const contentIsHtml = hasContent && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout showMainContainer={false}>
        <DefaultAboutContent />
        <Footer />
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
          sandbox='allow-forms allow-popups allow-popups-to-escape-sandbox allow-scripts'
        />
        <Footer />
      </PublicLayout>
    )
  }

  if (contentIsHtml) {
    return (
      <PublicLayout showMainContainer={false}>
        <RichContent
          mode='html'
          htmlVariant='isolated'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
        <Footer />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout showMainContainer={false}>
      <div className='mx-auto max-w-4xl px-6 pt-24 pb-16 md:pt-32'>
        <RichContent
          mode='markdown'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </div>
      <Footer />
    </PublicLayout>
  )
}
