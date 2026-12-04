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
import { useTranslation } from 'react-i18next'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import type { DocsSnippets } from '../data/snippets'
import { CodeSnippet } from './code-snippet'

export function ApiKeysSection() {
  const { t } = useTranslation()

  const practices = [
    {
      title: t('One key per tool or project'),
      body: t(
        'Create separate keys for your IDE, CLI, and scripts so you can track usage cleanly and revoke a single key without disrupting other tools.'
      ),
    },
    {
      title: t('Scope models, budget, and expiry'),
      body: t(
        'Limit each key to only the models it needs, set a quota cap, and add an expiration date for temporary testing keys.'
      ),
    },
    {
      title: t('Keep keys out of source control'),
      body: t(
        'Store sk-... keys in local .env files or your secret manager. If a key is exposed, disable or delete it immediately in API Keys.'
      ),
    },
  ]

  return (
    <section id='api-keys' className='scroll-mt-24 space-y-5'>
      <div>
        <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
          {t('Managing API Keys')}
        </h2>
        <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
          {t(
            'Create and manage your personal keys in'
          )}{' '}
          <Link
            to='/keys'
            className='text-brand hover:underline font-medium'
          >
            {t('API Keys')}
          </Link>
          .
        </p>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {practices.map((item) => (
          <div
            key={item.title}
            className='border-border bg-card rounded-xl border p-4'
          >
            <h3 className='text-foreground text-sm font-semibold'>
              {item.title}
            </h3>
            <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

interface WorkflowsSectionProps {
  snippets: DocsSnippets
}

export function WorkflowsSection(props: WorkflowsSectionProps) {
  const { t } = useTranslation()

  return (
    <section id='workflows' className='scroll-mt-24 space-y-5'>
      <div>
        <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
          {t('Common Workflows')}
        </h2>
        <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
          {t(
            'Ready-to-use examples for streaming, structured JSON, vision, and embeddings.'
          )}
        </p>
      </div>

      <Tabs defaultValue='stream' className='gap-4'>
        <TabsList className='flex-wrap'>
          <TabsTrigger value='stream'>{t('Streaming')}</TabsTrigger>
          <TabsTrigger value='json'>{t('Structured JSON')}</TabsTrigger>
          <TabsTrigger value='vision'>{t('Vision')}</TabsTrigger>
          <TabsTrigger value='embeddings'>{t('Embeddings')}</TabsTrigger>
        </TabsList>

        <TabsContent value='stream'>
          <CodeSnippet code={props.snippets.workflowStream} label='typescript' />
        </TabsContent>
        <TabsContent value='json'>
          <CodeSnippet
            code={props.snippets.workflowStructured}
            label='typescript'
          />
        </TabsContent>
        <TabsContent value='vision'>
          <CodeSnippet code={props.snippets.workflowVision} label='typescript' />
        </TabsContent>
        <TabsContent value='embeddings'>
          <CodeSnippet
            code={props.snippets.workflowEmbeddings}
            label='typescript'
          />
        </TabsContent>
      </Tabs>
    </section>
  )
}

export function UsageSection() {
  const { t } = useTranslation()

  const items = [
    {
      title: t('Usage Logs'),
      body: t(
        'Review every request in your Console to inspect prompt/completion tokens, cache hits, latency, and exact cost.'
      ),
      href: '/dashboard',
      linkLabel: t('Open Console'),
    },
    {
      title: t('Model Square'),
      body: t(
        'Check which models are enabled for your group, compare per-token rates, and copy exact model IDs.'
      ),
      href: '/pricing',
      linkLabel: t('Browse Model Square'),
    },
    {
      title: t('Prompt Caching'),
      body: t(
        'Keep stable system prompts and tool schemas at the start of messages to benefit from automatic cache reads on supported models.'
      ),
    },
  ]

  return (
    <section id='usage' className='scroll-mt-24 space-y-5'>
      <div>
        <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
          {t('Usage & Quotas')}
        </h2>
        <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
          {t(
            'Track your token consumption and understand how requests are metered.'
          )}
        </p>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {items.map((item) => (
          <div
            key={item.title}
            className='border-border bg-card flex flex-col justify-between rounded-xl border p-4'
          >
            <div>
              <h3 className='text-foreground text-sm font-semibold'>
                {item.title}
              </h3>
              <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
                {item.body}
              </p>
            </div>
            {item.href && item.linkLabel ? (
              <Link
                to={item.href}
                className='text-brand mt-4 inline-block text-xs font-medium hover:underline'
              >
                {item.linkLabel}
              </Link>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}

export function TroubleshootingSection() {
  const { t } = useTranslation()

  const errorRows = [
    {
      code: '400',
      meaning: t('Invalid request payload'),
      action: t(
        'Check required fields, parameter types, and whether the model supports the requested feature.'
      ),
    },
    {
      code: '401',
      meaning: t('Invalid or missing API key'),
      action: t(
        'Check the Authorization / x-api-key header and key status in API Keys.'
      ),
    },
    {
      code: '403',
      meaning: t('Model or group not allowed'),
      action: t(
        'Verify the key model allowlist and your user group in the console.'
      ),
    },
    {
      code: '404',
      meaning: t('Endpoint or model not found'),
      action: t(
        'Make sure your base URL does not double /v1 (e.g. /v1/v1/...) and verify the model ID.'
      ),
    },
    {
      code: '429',
      meaning: t('Rate limit or quota reached'),
      action: t(
        'Retry with backoff, or request a quota/rate adjustment from an admin.'
      ),
    },
    {
      code: '503',
      meaning: t('No healthy upstream channel'),
      action: t(
        'Try another model in Model Square or contact your gateway administrator.'
      ),
    },
  ]

  const faqs = [
    {
      q: t('Why am I getting 404 with /v1/v1/... in the URL?'),
      a: t(
        'Some clients append /v1 automatically while others expect it in the Base URL. For OpenAI SDKs use .../v1; for Anthropic / Claude Code use the root gateway URL without /v1.'
      ),
    },
    {
      q: t('Can I call Claude or Gemini models through the OpenAI SDK?'),
      a: t(
        'Yes. You can pass Claude or Gemini model IDs to /v1/chat/completions for standard chat, or use /v1/messages and /v1beta/... when you need native provider features.'
      ),
    },
    {
      q: t('Why is a model missing in my editor or returning 403?'),
      a: t(
        'Check two things: the model is listed as available in Model Square for your group, and your API key does not have a model restriction excluding it.'
      ),
    },
  ]

  return (
    <section id='errors' className='scroll-mt-24 space-y-6'>
      <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
        {t('Troubleshooting & FAQ')}
      </h2>

      <div className='border-border bg-card overflow-x-auto rounded-xl border'>
        <table className='w-full text-left text-sm'>
          <thead className='border-border bg-muted/35 border-b text-xs'>
            <tr>
              <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                {t('Status')}
              </th>
              <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                {t('Cause')}
              </th>
              <th className='text-muted-foreground px-4 py-2.5 font-medium'>
                {t('What to check')}
              </th>
            </tr>
          </thead>
          <tbody className='divide-border divide-y'>
            {errorRows.map((row) => (
              <tr key={row.code}>
                <td className='text-foreground px-4 py-2.5 font-mono text-xs font-semibold tabular-nums'>
                  {row.code}
                </td>
                <td className='text-foreground px-4 py-2.5 text-sm font-medium'>
                  {row.meaning}
                </td>
                <td className='text-muted-foreground px-4 py-2.5 text-sm'>
                  {row.action}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className='space-y-3'>
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className='border-border bg-card rounded-xl border p-4'
          >
            <h3 className='text-foreground text-sm font-semibold'>{faq.q}</h3>
            <p className='text-muted-foreground mt-1.5 text-sm leading-relaxed'>
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
