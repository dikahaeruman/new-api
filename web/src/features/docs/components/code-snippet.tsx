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
import { cn } from '@/lib/utils'

interface CodeSnippetProps {
  code: string
  label?: string
  className?: string
}

export function CodeSnippet(props: CodeSnippetProps) {
  const { t } = useTranslation()

  return (
    <div
      className={cn(
        'border-border bg-card overflow-hidden rounded-xl border',
        props.className
      )}
    >
      <div className='border-border/80 bg-muted/35 flex items-center justify-between gap-2 border-b px-3.5 py-2'>
        <span className='text-muted-foreground font-mono text-xs'>
          {props.label ?? 'shell'}
        </span>
        <CopyButton
          value={props.code}
          size='sm'
          variant='ghost'
          aria-label={t('Copy snippet')}
        />
      </div>
      <pre className='overflow-x-auto p-4 font-mono text-[13px] leading-relaxed'>
        <code className='text-foreground'>{props.code}</code>
      </pre>
    </div>
  )
}
