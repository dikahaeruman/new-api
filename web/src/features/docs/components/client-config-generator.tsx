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
import { KeyRound, Loader2, RotateCcw, ShieldCheck } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { fetchTokenKey, getApiKeys } from '@/features/keys/api'
import { API_KEY_STATUS } from '@/features/keys/constants'
import { useAuthStore } from '@/stores/auth-store'

import { buildClientConfigs, PLACEHOLDER_API_KEY } from '../data/snippets'
import { CodeSnippet } from './code-snippet'

const PLACEHOLDER_KEY_VALUE = 'placeholder'

interface ClientConfigGeneratorProps {
  origin: string
  selectedModel: string
  claudeModel: string
}

export function ClientConfigGenerator(props: ClientConfigGeneratorProps) {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.auth.user)
  const [selectedKeyId, setSelectedKeyId] = useState<string>(
    PLACEHOLDER_KEY_VALUE
  )
  const [resolvedSecret, setResolvedSecret] = useState<string | null>(null)
  const [isResolvingKey, setIsResolvingKey] = useState(false)
  const [resolveFailed, setResolveFailed] = useState(false)
  const requestCounterRef = useRef(0)

  const keysQuery = useQuery({
    queryKey: ['docs', 'api-keys', user?.id],
    queryFn: () => getApiKeys({ p: 1, size: 50 }),
    enabled: Boolean(user),
    retry: false,
    staleTime: 60 * 1000,
    meta: { errorToast: false },
  })

  const activeKeys = useMemo(() => {
    const items = keysQuery.data?.data?.items
    if (!Array.isArray(items)) return []
    return items.filter((item) => item.status === API_KEY_STATUS.ENABLED)
  }, [keysQuery.data])

  const keyOptions = useMemo(() => {
    const options = [
      {
        value: PLACEHOLDER_KEY_VALUE,
        label: t('Placeholder (sk-...)'),
      },
    ]

    for (const item of activeKeys) {
      const label = item.name.trim() || t('Key #{{id}}', { id: item.id })
      options.push({
        value: String(item.id),
        label,
      })
    }

    return options
  }, [activeKeys, t])

  const effectiveSelectedValue = user ? selectedKeyId : PLACEHOLDER_KEY_VALUE
  const isUsingRealKey =
    Boolean(user) &&
    effectiveSelectedValue !== PLACEHOLDER_KEY_VALUE &&
    Boolean(resolvedSecret)
  const activeApiKey = isUsingRealKey
    ? (resolvedSecret ?? PLACEHOLDER_API_KEY)
    : PLACEHOLDER_API_KEY

  const configs = useMemo(
    () =>
      buildClientConfigs(props.origin, {
        model: props.selectedModel,
        claudeModel: props.claudeModel,
        apiKey: activeApiKey,
      }),
    [props.origin, props.selectedModel, props.claudeModel, activeApiKey]
  )

  const resetToPlaceholder = () => {
    requestCounterRef.current += 1
    setSelectedKeyId(PLACEHOLDER_KEY_VALUE)
    setResolvedSecret(null)
    setIsResolvingKey(false)
    setResolveFailed(false)
  }

  const handleKeyChange = async (nextValue: string | null) => {
    if (!nextValue || nextValue === PLACEHOLDER_KEY_VALUE) {
      resetToPlaceholder()
      return
    }

    const numericId = Number(nextValue)
    if (!Number.isFinite(numericId)) {
      resetToPlaceholder()
      return
    }

    const requestId = requestCounterRef.current + 1
    requestCounterRef.current = requestId
    setSelectedKeyId(nextValue)
    setResolvedSecret(null)
    setIsResolvingKey(true)
    setResolveFailed(false)

    try {
      const response = await fetchTokenKey(numericId)
      if (requestCounterRef.current !== requestId) return

      const rawKey = response.data?.key?.trim()
      if (response.success && rawKey) {
        const fullKey = rawKey.startsWith('sk-') ? rawKey : `sk-${rawKey}`
        setResolvedSecret(fullKey)
      } else {
        setResolveFailed(true)
      }
    } catch {
      if (requestCounterRef.current !== requestId) return
      setResolveFailed(true)
    } finally {
      if (requestCounterRef.current === requestId) {
        setIsResolvingKey(false)
      }
    }
  }

  return (
    <section id='config-generator' className='scroll-mt-24 space-y-5'>
      <div>
        <h2 className='font-display text-foreground text-2xl font-semibold tracking-tight'>
          {t('Client Config Generator')}
        </h2>
        <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
          {t(
            'Copy ready-to-paste environment variables or editor settings synced with your selected model.'
          )}
        </p>
      </div>

      <div className='border-border bg-card space-y-3 rounded-xl border p-4'>
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='min-w-0 space-y-1'>
            <span className='text-muted-foreground block text-[11px] font-medium'>
              {t('Selected Model')}
            </span>
            <code className='text-foreground block truncate font-mono text-sm'>
              {props.selectedModel}
            </code>
          </div>

          <div className='flex flex-col gap-2 sm:items-end'>
            <span className='text-muted-foreground flex items-center gap-1.5 text-[11px] font-medium'>
              <KeyRound aria-hidden='true' className='size-3.5' />
              <span>{t('API Key')}</span>
            </span>

            {user ? (
              <div className='flex flex-wrap items-center gap-2'>
                <Select
                  value={effectiveSelectedValue}
                  items={keyOptions}
                  disabled={keysQuery.isLoading || isResolvingKey}
                  onValueChange={(value) => {
                    void handleKeyChange(value)
                  }}
                >
                  <SelectTrigger
                    aria-label={t('Select API key for generated config')}
                    className='bg-background min-w-52 sm:max-w-64'
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {keyOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {effectiveSelectedValue !== PLACEHOLDER_KEY_VALUE ? (
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={resetToPlaceholder}
                    className='h-8 px-2.5 text-xs'
                  >
                    <RotateCcw aria-hidden='true' className='size-3.5' />
                    <span>{t('Use placeholder')}</span>
                  </Button>
                ) : null}
              </div>
            ) : (
              <p className='text-muted-foreground text-xs'>
                <Link
                  to='/sign-in'
                  className='text-brand font-medium hover:underline'
                >
                  {t('Sign in')}
                </Link>{' '}
                {t('to populate a key from')}{' '}
                <Link
                  to='/keys'
                  className='text-brand font-medium hover:underline'
                >
                  {t('API Keys')}
                </Link>
                {t(', or copy with the sk-... placeholder.')}
              </p>
            )}
          </div>
        </div>

        {isResolvingKey ? (
          <p className='text-muted-foreground flex items-center gap-1.5 text-xs'>
            <Loader2 aria-hidden='true' className='size-3.5 animate-spin' />
            <span>{t('Loading selected key...')}</span>
          </p>
        ) : null}

        {resolveFailed ? (
          <p className='text-destructive text-xs'>
            {t(
              'Could not load the selected key. Using the sk-... placeholder instead.'
            )}
          </p>
        ) : null}

        {isUsingRealKey ? (
          <p className='text-muted-foreground flex items-center gap-1.5 text-xs'>
            <ShieldCheck aria-hidden='true' className='text-brand size-3.5' />
            <span>
              {t(
                'Your API key is populated locally for copying only. Do not commit generated files to source control.'
              )}
            </span>
          </p>
        ) : null}

        {user && !keysQuery.isLoading && activeKeys.length === 0 ? (
          <p className='text-muted-foreground text-xs'>
            {t('No active API keys found.')}{' '}
            <Link
              to='/keys'
              className='text-brand font-medium hover:underline'
            >
              {t('Create one in API Keys')}
            </Link>
            .
          </p>
        ) : null}
      </div>

      <Tabs defaultValue='env' className='gap-4'>
        <TabsList className='flex-wrap'>
          <TabsTrigger value='env'>.env</TabsTrigger>
          <TabsTrigger value='claude-code'>Claude Code</TabsTrigger>
          <TabsTrigger value='codex-cli'>Codex / CLI</TabsTrigger>
          <TabsTrigger value='cursor-cline'>Cursor / Cline</TabsTrigger>
        </TabsList>

        <TabsContent value='env'>
          <CodeSnippet code={configs.env} label='.env' />
        </TabsContent>
        <TabsContent value='claude-code'>
          <CodeSnippet code={configs.claudeCode} label='bash' />
        </TabsContent>
        <TabsContent value='codex-cli'>
          <CodeSnippet code={configs.codexCli} label='bash' />
        </TabsContent>
        <TabsContent value='cursor-cline'>
          <CodeSnippet code={configs.cursorCline} label='json' />
        </TabsContent>
      </Tabs>
    </section>
  )
}
