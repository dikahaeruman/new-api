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
import { Link } from '@tanstack/react-router'
import { KeyRound, LayoutGrid } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { CopyButton } from '@/components/copy-button'
import { PublicLayout } from '@/components/layout'
import { Footer } from '@/components/layout/components/footer'
import { Button } from '@/components/ui/button'
import { Combobox } from '@/components/ui/combobox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useStatus } from '@/hooks/use-status'
import { useSystemConfig } from '@/hooks/use-system-config'
import { DEFAULT_SYSTEM_NAME } from '@/lib/constants'

import { ClientConfigGenerator } from './components/client-config-generator'
import { CodeSnippet } from './components/code-snippet'
import {
  ApiKeysSection,
  TroubleshootingSection,
  UsageSection,
  WorkflowsSection,
} from './components/docs-user-sections'
import { buildDocsSnippets } from './data/snippets'
import { useDocsModels } from './hooks/use-docs-models'

export function Docs() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const { systemName } = useSystemConfig()
  const displayName = systemName || DEFAULT_SYSTEM_NAME
  const {
    availableModels,
    liveCount,
    isLive,
    selectedModel,
    setSelectedModel,
    resolvedModels,
  } = useDocsModels()

  let origin = 'https://your-gateway.example.com'
  if (
    typeof status?.server_address === 'string' &&
    status.server_address.trim().length > 0
  ) {
    origin = status.server_address.trim().replace(/\/+$/, '')
  } else if (typeof window !== 'undefined' && window.location.origin) {
    origin = window.location.origin
  }
  const baseUrl = `${origin}/v1`

  const modelOptions = useMemo(
    () =>
      availableModels.map((modelName) => ({
        value: modelName,
        label: modelName,
      })),
    [availableModels]
  )

  const snippets = useMemo(
    () =>
      buildDocsSnippets(origin, {
        model: resolvedModels.primaryModel,
        claudeModel: resolvedModels.claudeModel,
        geminiModel: resolvedModels.geminiModel,
        embeddingModel: resolvedModels.embeddingModel,
      }),
    [origin, resolvedModels]
  )

  const toc = [
    { id: 'getting-started', label: t('Getting Started') },
    { id: 'config-generator', label: t('Client Config Generator') },
    { id: 'api-keys', label: t('Managing API Keys') },
    { id: 'clients', label: t('Client & IDE Setup') },
    { id: 'workflows', label: t('Common Workflows') },
    { id: 'api', label: t('API Reference') },
    { id: 'usage', label: t('Usage & Quotas') },
    { id: 'errors', label: t('Troubleshooting & FAQ') },
  ]

  const endpoints = [
    {
      method: 'POST',
      path: '/v1/chat/completions',
      protocol: 'OpenAI',
      purpose: t('Chat completions & streaming'),
    },
    {
      method: 'POST',
      path: '/v1/responses',
      protocol: 'OpenAI',
      purpose: t('Responses API & tool workflows'),
    },
    {
      method: 'POST',
      path: '/v1/messages',
      protocol: 'Anthropic',
      purpose: t('Native Claude Messages API'),
    },
    {
      method: 'POST',
      path: '/v1beta/models/{model}:generateContent',
      protocol: 'Gemini',
      purpose: t('Native Gemini generateContent'),
    },
    {
      method: 'POST',
      path: '/v1/embeddings',
      protocol: 'OpenAI',
      purpose: t('Vector embeddings'),
    },
    {
      method: 'POST',
      path: '/v1/images/generations',
      protocol: 'OpenAI',
      purpose: t('Image generation'),
    },
    {
      method: 'POST',
      path: '/v1/audio/transcriptions',
      protocol: 'OpenAI',
      purpose: t('Speech-to-text transcription'),
    },
    {
      method: 'GET',
      path: '/v1/models',
      protocol: 'OpenAI',
      purpose: t('List models permitted for your API key'),
    },
  ]

  return (
    <PublicLayout showMainContainer={false}>
      <div className='mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-32'>
        {/* Page header */}
        <div className='border-border border-b pb-8'>
          <h1 className='font-display text-foreground text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl'>
            {t('{{systemName}} Documentation', { systemName: displayName })}
          </h1>
          <p className='text-muted-foreground mt-3 max-w-[60ch] text-base leading-relaxed'>
            {t(
              'Internal reference for connecting SDKs, editors, and CLI tools to this AI gateway.'
            )}
          </p>

          <div className='mt-6 flex flex-col gap-3 lg:flex-row lg:items-stretch'>
            <div className='border-border bg-card flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border px-3.5 py-2'>
              <div className='min-w-0'>
                <span className='text-muted-foreground block text-[11px]'>
                  {t('Base URL')}
                </span>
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

            <div className='border-border bg-card flex min-w-0 flex-1 flex-col justify-center gap-1 rounded-xl border px-3.5 py-2'>
              <div className='flex items-center justify-between gap-2'>
                <label
                  htmlFor='docs-model-selector'
                  className='text-muted-foreground text-[11px]'
                >
                  {t('Example Model')}
                </label>
                <span className='text-muted-foreground text-[11px]'>
                  {isLive
                    ? t('{{count}} gateway models', { count: liveCount })
                    : t('Default examples')}
                </span>
              </div>
              <Combobox
                id='docs-model-selector'
                options={modelOptions}
                value={selectedModel}
                onValueChange={(value) => {
                  if (value) setSelectedModel(value)
                }}
                placeholder={t('Select a model')}
                searchPlaceholder={t('Search models...')}
                emptyText={t('No models found')}
                aria-label={t('Select example model')}
                openOnFocus
                className='w-full font-mono text-sm'
              />
            </div>

            <div className='flex flex-wrap items-center gap-2 lg:shrink-0'>
              <Button
                variant='outline'
                className='h-10 rounded-lg px-3.5 text-sm'
                render={<Link to='/keys' />}
              >
                <KeyRound aria-hidden='true' className='size-4' />
                <span>{t('API Keys')}</span>
              </Button>
              <Button
                variant='outline'
                className='h-10 rounded-lg px-3.5 text-sm'
                render={<Link to='/pricing' />}
              >
                <LayoutGrid aria-hidden='true' className='size-4' />
                <span>{t('Model Square')}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Two-column layout: sticky TOC + docs body */}
        <div className='mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12'>
          <aside className='lg:col-span-3'>
            <nav
              aria-label={t('On this page')}
              className='flex flex-wrap gap-2 lg:sticky lg:top-24 lg:flex-col lg:gap-1'
            >
              <p className='text-muted-foreground mb-1 hidden text-xs font-medium lg:block'>
                {t('On this page')}
              </p>
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className='text-muted-foreground hover:text-foreground hover:bg-muted/50 focus-visible:ring-ring/50 rounded-md px-2.5 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none'
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          <main className='min-w-0 space-y-14 lg:col-span-9'>
            {/* 1. Getting Started */}
            <section id='getting-started' className='scroll-mt-24 space-y-5'>
              <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
                {t('Getting Started')}
              </h2>
              <ol className='space-y-4'>
                <li className='border-border bg-card flex items-start gap-3.5 rounded-xl border p-4'>
                  <span className='border-brand/40 bg-brand/10 text-brand font-display mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums'>
                    1
                  </span>
                  <div className='min-w-0'>
                    <h3 className='text-foreground text-sm font-semibold'>
                      {t('Sign in and create an API key')}
                    </h3>
                    <p className='text-muted-foreground mt-1 text-sm leading-relaxed'>
                      {t(
                        'Open API Keys in the console, create a key for your app or editor, and restrict allowed models or spend if needed.'
                      )}
                    </p>
                  </div>
                </li>
                <li className='border-border bg-card flex items-start gap-3.5 rounded-xl border p-4'>
                  <span className='border-brand/40 bg-brand/10 text-brand font-display mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums'>
                    2
                  </span>
                  <div className='min-w-0'>
                    <h3 className='text-foreground text-sm font-semibold'>
                      {t('Set the base URL')}
                    </h3>
                    <p className='text-muted-foreground mt-1 text-sm leading-relaxed'>
                      {t(
                        'Use {{baseUrl}} for OpenAI-compatible SDKs and apps, or {{origin}} for Anthropic / Claude Code (do not append /v1 twice).',
                        { baseUrl, origin }
                      )}
                    </p>
                  </div>
                </li>
                <li className='border-border bg-card flex items-start gap-3.5 rounded-xl border p-4'>
                  <span className='border-brand/40 bg-brand/10 text-brand font-display mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums'>
                    3
                  </span>
                  <div className='min-w-0'>
                    <h3 className='text-foreground text-sm font-semibold'>
                      {t('Pick a model')}
                    </h3>
                    <p className='text-muted-foreground mt-1 text-sm leading-relaxed'>
                      {t(
                        'Use the exact model ID listed in Model Square or returned by GET /v1/models.'
                      )}
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            {/* 2. Client Config Generator */}
            <ClientConfigGenerator
              origin={origin}
              selectedModel={resolvedModels.primaryModel}
              claudeModel={resolvedModels.claudeModel}
            />

            {/* 3. Managing API Keys */}
            <ApiKeysSection />

            {/* 3. Client & IDE Setup */}
            <section id='clients' className='scroll-mt-24 space-y-5'>
              <div>
                <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
                  {t('Client & IDE Setup')}
                </h2>
                <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
                  {t(
                    'All snippets below already include this gateway address.'
                  )}
                </p>
              </div>

              <Tabs defaultValue='openai-ts' className='gap-4'>
                <TabsList className='flex-wrap'>
                  <TabsTrigger value='openai-ts'>OpenAI (TS)</TabsTrigger>
                  <TabsTrigger value='openai-py'>OpenAI (Python)</TabsTrigger>
                  <TabsTrigger value='claude-code'>Claude Code</TabsTrigger>
                  <TabsTrigger value='codex-cli'>CLI / Codex</TabsTrigger>
                  <TabsTrigger value='anthropic-ts'>Anthropic SDK</TabsTrigger>
                  <TabsTrigger value='vercel-ai'>Vercel AI SDK</TabsTrigger>
                  <TabsTrigger value='apps'>{t('Editors & Apps')}</TabsTrigger>
                </TabsList>

                <TabsContent value='openai-ts'>
                  <CodeSnippet code={snippets.openaiTs} label='typescript' />
                </TabsContent>
                <TabsContent value='openai-py'>
                  <CodeSnippet code={snippets.openaiPy} label='python' />
                </TabsContent>
                <TabsContent value='claude-code'>
                  <CodeSnippet code={snippets.claudeCode} label='bash' />
                </TabsContent>
                <TabsContent value='codex-cli'>
                  <CodeSnippet code={snippets.codexCli} label='bash' />
                </TabsContent>
                <TabsContent value='anthropic-ts'>
                  <CodeSnippet code={snippets.anthropicTs} label='typescript' />
                </TabsContent>
                <TabsContent value='vercel-ai'>
                  <CodeSnippet code={snippets.vercelAiSdk} label='typescript' />
                </TabsContent>
                <TabsContent value='apps'>
                  <div className='border-border bg-card space-y-3 rounded-xl border p-4 text-sm'>
                    <p className='text-muted-foreground leading-relaxed'>
                      {t(
                        'For Cursor, Cline, Cherry Studio, CC Switch, or OpenWebUI, configure an OpenAI-compatible provider with:'
                      )}
                    </p>
                    <dl className='grid grid-cols-1 gap-2 sm:grid-cols-[120px_1fr]'>
                      <dt className='text-muted-foreground font-medium'>
                        {t('Base URL')}
                      </dt>
                      <dd className='text-foreground font-mono break-all'>
                        {baseUrl}
                      </dd>
                      <dt className='text-muted-foreground font-medium'>
                        {t('API Key')}
                      </dt>
                      <dd className='text-foreground'>
                        {t('Your sk-... key from API Keys')}
                      </dd>
                      <dt className='text-muted-foreground font-medium'>
                        {t('Model')}
                      </dt>
                      <dd className='text-foreground font-mono break-all'>
                        {resolvedModels.primaryModel}
                      </dd>
                    </dl>
                  </div>
                </TabsContent>
              </Tabs>
            </section>

            {/* 4. Common Workflows */}
            <WorkflowsSection snippets={snippets} />

            {/* 5. API Reference */}
            <section id='api' className='scroll-mt-24 space-y-5'>
              <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
                {t('API Reference')}
              </h2>

              <div className='border-border bg-card overflow-x-auto rounded-xl border'>
                <table className='w-full text-left text-sm'>
                  <thead className='border-border bg-muted/35 border-b text-xs'>
                    <tr>
                      <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                        {t('Method')}
                      </th>
                      <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                        {t('Endpoint')}
                      </th>
                      <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                        {t('Protocol')}
                      </th>
                      <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                        {t('Description')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className='divide-border divide-y'>
                    {endpoints.map((ep) => (
                      <tr key={ep.path}>
                        <td className='text-brand px-4 py-2.5 font-mono text-xs font-semibold'>
                          {ep.method}
                        </td>
                        <td className='text-foreground px-4 py-2.5 font-mono text-xs'>
                          {ep.path}
                        </td>
                        <td className='text-muted-foreground px-4 py-2.5 text-xs'>
                          {ep.protocol}
                        </td>
                        <td className='text-muted-foreground px-4 py-2.5 text-sm'>
                          {ep.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Tabs defaultValue='chat' className='gap-4'>
                <TabsList className='flex-wrap'>
                  <TabsTrigger value='chat'>Chat</TabsTrigger>
                  <TabsTrigger value='responses'>Responses</TabsTrigger>
                  <TabsTrigger value='claude'>Claude</TabsTrigger>
                  <TabsTrigger value='gemini'>Gemini</TabsTrigger>
                  <TabsTrigger value='models'>Models</TabsTrigger>
                </TabsList>
                <TabsContent value='chat'>
                  <CodeSnippet code={snippets.curlChat} label='curl' />
                </TabsContent>
                <TabsContent value='responses'>
                  <CodeSnippet code={snippets.curlResponses} label='curl' />
                </TabsContent>
                <TabsContent value='claude'>
                  <CodeSnippet code={snippets.curlClaude} label='curl' />
                </TabsContent>
                <TabsContent value='gemini'>
                  <CodeSnippet code={snippets.curlGemini} label='curl' />
                </TabsContent>
                <TabsContent value='models'>
                  <CodeSnippet code={snippets.curlModels} label='curl' />
                </TabsContent>
              </Tabs>
            </section>

            {/* 6. Usage & Quotas */}
            <UsageSection />

            {/* 7. Troubleshooting & FAQ */}
            <TroubleshootingSection />
          </main>
        </div>
      </div>

      <Footer />
    </PublicLayout>
  )
}
