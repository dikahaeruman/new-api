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
import { useMemo, useState } from 'react'

import { getPricing } from '@/features/pricing/api'

import {
  DEFAULT_DOCS_MODELS,
  DEFAULT_PRIMARY_MODEL,
  extractUniqueSortedModels,
  resolveDocsModels,
} from '../data/snippets'

export function useDocsModels() {
  const [pickedModel, setPickedModel] = useState<string | null>(null)

  const pricingQuery = useQuery({
    queryKey: ['docs', 'pricing-models'],
    queryFn: getPricing,
    staleTime: 5 * 60 * 1000,
    retry: false,
    meta: { errorToast: false },
  })

  const liveModels = useMemo(() => {
    const payload = pricingQuery.data
    if (!payload || payload.success === false) return []
    return extractUniqueSortedModels(payload.data)
  }, [pricingQuery.data])

  const isLive = liveModels.length > 0

  const availableModels = useMemo<readonly string[]>(() => {
    if (isLive) return liveModels
    return DEFAULT_DOCS_MODELS
  }, [isLive, liveModels])

  const selectedModel = useMemo(() => {
    if (pickedModel && availableModels.includes(pickedModel)) {
      return pickedModel
    }
    if (availableModels.includes(DEFAULT_PRIMARY_MODEL)) {
      return DEFAULT_PRIMARY_MODEL
    }
    return availableModels[0] ?? DEFAULT_PRIMARY_MODEL
  }, [availableModels, pickedModel])

  const resolvedModels = useMemo(
    () => resolveDocsModels(selectedModel, liveModels),
    [selectedModel, liveModels]
  )

  return {
    availableModels,
    liveCount: liveModels.length,
    isLive,
    isLoading: pricingQuery.isLoading,
    selectedModel,
    setSelectedModel: setPickedModel,
    resolvedModels,
  }
}
