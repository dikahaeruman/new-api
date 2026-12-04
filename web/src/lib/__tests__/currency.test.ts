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
*/
import { afterEach, describe, expect, test } from 'vitest'

import {
  formatBillingCurrencyFromUSD,
  formatCurrencyFromUSD,
  formatLocalCurrencyAmount,
} from '@/lib/currency'
import { mapStatusDataToConfig } from '@/lib/status-query'
import { useSystemConfigStore } from '@/stores/system-config-store'

afterEach(() => {
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
})

describe('custom currency number locale', () => {
  test('uses the configured Indonesian locale for custom currency separators', () => {
    const config = mapStatusDataToConfig({
      quota_display_type: 'CUSTOM',
      custom_currency_symbol: 'Rp',
      custom_currency_exchange_rate: 1,
      custom_currency_locale: 'id-ID',
    })

    useSystemConfigStore.getState().setConfig(config)

    expect(formatCurrencyFromUSD(1234567, { locale: 'en-US' })).toBe(
      'Rp 1.234.567'
    )
  })

  test('uses the custom locale for billing and already-converted custom amounts', () => {
    useSystemConfigStore.getState().setConfig(
      mapStatusDataToConfig({
        quota_display_type: 'CUSTOM',
        custom_currency_symbol: 'Rp',
        custom_currency_exchange_rate: 1,
        custom_currency_locale: 'id-ID',
      })
    )

    expect(formatBillingCurrencyFromUSD(1234567, { locale: 'en-US' })).toBe(
      'Rp 1.234.567'
    )
    expect(formatLocalCurrencyAmount(1234567, { locale: 'en-US' })).toBe(
      'Rp 1.234.567'
    )
  })

  test('keeps the custom currency locale optional for existing configurations', () => {
    const config = mapStatusDataToConfig({
      quota_display_type: 'CUSTOM',
      custom_currency_symbol: 'Rp',
      custom_currency_exchange_rate: 1,
    })

    expect(config.currency?.customCurrencyLocale).toBe('')
  })
})
