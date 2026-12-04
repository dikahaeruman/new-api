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
import type { SVGProps } from 'react'

import { cn } from '@/lib/utils'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      id='torana-logo'
      viewBox='222 137 580 580'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='currentColor'
      className={cn('text-brand size-6', className)}
      {...props}
    >
      <title>Torana</title>
      <path d='M240 230Q512 262 784 230C778 270 752 295 712 295H312C272 295 246 270 240 230Z' />
      <path d='M290 313H734C732 340 715 360 690 360H334C309 360 292 340 290 313Z' />
      <path d='M488 360H536V434.8A62 62 0 0 0 488 434.8Z' />
      <circle cx='512' cy='492' r='48' />
      <path d='M352 380H406V625H326V598H352Z' />
      <path d='M620 380H674V598H700V625H620Z' />
    </svg>
  )
}
