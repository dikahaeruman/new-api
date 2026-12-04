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
import type { LucideIcon } from 'lucide-react'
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
/* eslint-disable react-refresh/only-export-components */
import * as React from 'react'

import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard'
import { stringToColor } from '@/lib/colors'
import { cn } from '@/lib/utils'

export const dotColorMap = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
  info: 'bg-info',
  neutral: 'bg-neutral',
  purple: 'bg-chart-4',
  amber: 'bg-warning',
  blue: 'bg-chart-1',
  cyan: 'bg-chart-2',
  green: 'bg-success',
  grey: 'bg-neutral',
  indigo: 'bg-chart-1',
  'light-blue': 'bg-info',
  'light-green': 'bg-emerald-400',
  lime: 'bg-chart-3',
  orange: 'bg-warning',
  pink: 'bg-chart-5',
  red: 'bg-destructive',
  teal: 'bg-chart-2',
  violet: 'bg-chart-4',
  yellow: 'bg-warning',
} as const

const badgeToneVarMap: Record<StatusVariant, string> = {
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--destructive)',
  info: 'var(--info)',
  neutral: 'var(--neutral)',
  purple: 'var(--chart-4)',
  amber: 'var(--warning)',
  blue: 'var(--chart-1)',
  cyan: 'var(--chart-2)',
  green: 'var(--success)',
  grey: 'var(--neutral)',
  indigo: 'var(--chart-1)',
  'light-blue': 'var(--info)',
  'light-green': 'var(--success)',
  lime: 'var(--chart-3)',
  orange: 'var(--warning)',
  pink: 'var(--chart-5)',
  red: 'var(--destructive)',
  teal: 'var(--chart-2)',
  violet: 'var(--chart-4)',
  yellow: 'var(--warning)',
}

export const textColorMap = {
  success: 'text-[color-mix(in_oklch,var(--success)_72%,var(--foreground))]',
  warning: 'text-[color-mix(in_oklch,var(--warning)_72%,var(--foreground))]',
  danger: 'text-[color-mix(in_oklch,var(--destructive)_72%,var(--foreground))]',
  info: 'text-[color-mix(in_oklch,var(--info)_72%,var(--foreground))]',
  neutral: 'text-muted-foreground',
  purple: 'text-[color-mix(in_oklch,var(--chart-4)_72%,var(--foreground))]',
  amber: 'text-[color-mix(in_oklch,var(--warning)_72%,var(--foreground))]',
  blue: 'text-[color-mix(in_oklch,var(--chart-1)_72%,var(--foreground))]',
  cyan: 'text-[color-mix(in_oklch,var(--chart-2)_72%,var(--foreground))]',
  green: 'text-[color-mix(in_oklch,var(--success)_72%,var(--foreground))]',
  grey: 'text-muted-foreground',
  indigo: 'text-[color-mix(in_oklch,var(--chart-1)_72%,var(--foreground))]',
  'light-blue': 'text-[color-mix(in_oklch,var(--info)_72%,var(--foreground))]',
  'light-green':
    'text-[color-mix(in_oklch,var(--success)_72%,var(--foreground))]',
  lime: 'text-[color-mix(in_oklch,var(--chart-3)_72%,var(--foreground))]',
  orange: 'text-[color-mix(in_oklch,var(--warning)_72%,var(--foreground))]',
  pink: 'text-[color-mix(in_oklch,var(--chart-5)_72%,var(--foreground))]',
  red: 'text-[color-mix(in_oklch,var(--destructive)_72%,var(--foreground))]',
  teal: 'text-[color-mix(in_oklch,var(--chart-2)_72%,var(--foreground))]',
  violet: 'text-[color-mix(in_oklch,var(--chart-4)_72%,var(--foreground))]',
  yellow: 'text-[color-mix(in_oklch,var(--warning)_72%,var(--foreground))]',
} as const

export type StatusVariant = keyof typeof dotColorMap

/** Controls the visual style of the badge.
 * - `badge`    — default pill with background and padding (default)
 * - `text`     — plain text, no background or padding, only color
 * - `underline`— plain text with a bottom border underline
 */
export type StatusBadgeType = 'badge' | 'text' | 'underline'

/** Context that lets ancestor components (e.g. MobileCardList field area)
 *  override the badge type without modifying every call site. */
export const StatusBadgeTypeContext =
  React.createContext<StatusBadgeType>('badge')

const sizeMap = {
  sm: 'h-5 gap-1 px-1.5 text-sm leading-none',
  md: 'h-5 gap-1 px-1.5 text-sm leading-none',
  lg: 'h-6 gap-1.5 px-2 text-sm leading-none',
} as const

const textSizeMap = {
  sm: 'gap-1 text-sm leading-none',
  md: 'gap-1 text-sm leading-none',
  lg: 'gap-1.5 text-sm leading-none',
} as const

export interface StatusBadgeProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  'children'
> {
  label?: string
  children?: React.ReactNode
  icon?: LucideIcon
  pulse?: boolean
  /** Kept for compatibility. Badges no longer render leading dots. */
  showDot?: boolean
  variant?: StatusVariant | null
  size?: 'sm' | 'md' | 'lg' | null
  copyable?: boolean
  copyText?: string
  autoColor?: string
  /** Visual style. Defaults to 'badge'. Can be overridden via StatusBadgeTypeContext. */
  type?: StatusBadgeType
}

export function StatusBadge({
  label,
  children,
  icon: Icon,
  variant,
  size = 'sm',
  pulse = false,
  showDot = false,
  copyable = true,
  copyText,
  autoColor,
  type: typeProp,
  className,
  onClick,
  ...props
}: StatusBadgeProps) {
  const { copyToClipboard } = useCopyToClipboard()
  const contextType = React.useContext(StatusBadgeTypeContext)
  const type = typeProp ?? contextType

  const computedVariant: StatusVariant = autoColor
    ? (stringToColor(autoColor) as StatusVariant)
    : (variant ?? 'neutral')

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (copyable) {
      e.stopPropagation()
      copyToClipboard(copyText || label || '')
    }
    onClick?.(e)
  }

  const content =
    children ??
    (label ? (
      <span className='min-w-0 truncate leading-normal'>{label}</span>
    ) : null)

  const isBadge = type === 'badge'
  const isNeutral = computedVariant === 'neutral' || computedVariant === 'grey'
  const title = copyable
    ? `Click to copy: ${copyText || label || ''}`
    : label || undefined
  const { style, ...restProps } = props
  const badgeStyle =
    isBadge && !isNeutral
      ? ({
          '--badge-tone': badgeToneVarMap[computedVariant],
          ...style,
        } as React.CSSProperties)
      : style

  return (
    <span
      data-slot='status-badge'
      className={cn(
        'inline-flex w-fit max-w-full min-w-0 shrink items-center font-medium tracking-normal whitespace-nowrap transition-colors',
        isBadge
          ? cn(
              'rounded-4xl border',
              sizeMap[size ?? 'sm'],
              isNeutral
                ? 'border-border bg-muted/60'
                : 'border-[color-mix(in_oklch,var(--badge-tone)_25%,transparent)] bg-[color-mix(in_oklch,var(--badge-tone)_14%,var(--card))]'
            )
          : cn(
              textSizeMap[size ?? 'sm'],
              type === 'underline' && 'border-b border-current pb-px'
            ),
        textColorMap[computedVariant],
        pulse && 'animate-pulse',
        copyable &&
          'cursor-copy hover:brightness-95 active:scale-95 dark:hover:brightness-110',
        className
      )}
      style={badgeStyle}
      onClick={handleClick}
      title={title}
      {...restProps}
    >
      {showDot && (
        <span
          className={cn(
            'inline-block size-1.5 shrink-0 rounded-full',
            dotColorMap[computedVariant]
          )}
          aria-hidden='true'
        />
      )}
      {Icon && <Icon className='size-3.5 shrink-0' />}
      {content}
    </span>
  )
}

export interface StatusBadgeListProps<T> extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'children'
> {
  empty?: React.ReactNode
  getKey?: (item: T, index: number) => React.Key
  items: T[]
  max?: number
  moreLabel?: (remaining: number) => string
  renderItem: (item: T, index: number) => React.ReactNode
}

export function StatusBadgeList<T>(props: StatusBadgeListProps<T>) {
  const {
    className,
    empty = <span className='text-muted-foreground text-xs'>-</span>,
    getKey,
    items,
    max = 2,
    moreLabel,
    renderItem,
    ...domProps
  } = props

  if (items.length === 0) {
    return empty
  }

  const displayed = items.slice(0, max)
  const remaining = items.length - max

  return (
    <div
      className={cn(
        'flex max-w-full min-w-0 items-center gap-1 overflow-hidden',
        className
      )}
      {...domProps}
    >
      {displayed.map((item, index) => (
        <React.Fragment key={getKey?.(item, index) ?? index}>
          {renderItem(item, index)}
        </React.Fragment>
      ))}
      {remaining > 0 && (
        <StatusBadge
          label={moreLabel?.(remaining) ?? `+${remaining}`}
          variant='neutral'
          size='sm'
          copyable={false}
          className='shrink-0'
        />
      )}
    </div>
  )
}

export const statusPresets = {
  active: {
    variant: 'success' as const,
    label: 'Active',
  },
  inactive: {
    variant: 'neutral' as const,
    label: 'Inactive',
  },
  invited: {
    variant: 'info' as const,
    label: 'Invited',
  },
  suspended: {
    variant: 'danger' as const,
    label: 'Suspended',
  },
  pending: {
    variant: 'warning' as const,
    label: 'Pending',
    pulse: true,
  },
} as const

export type StatusPreset = keyof typeof statusPresets
