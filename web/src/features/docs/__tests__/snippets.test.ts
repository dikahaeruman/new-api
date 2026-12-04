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
import { describe, expect, it } from 'vitest'

import {
  buildClientConfigs,
  buildDocsSnippets,
  DEFAULT_CLAUDE_MODEL,
  DEFAULT_EMBEDDING_MODEL,
  DEFAULT_GEMINI_MODEL,
  DEFAULT_PRIMARY_MODEL,
  extractUniqueSortedModels,
  PLACEHOLDER_API_KEY,
  resolveDocsModels,
} from '../data/snippets'

describe('extractUniqueSortedModels', () => {
  it('returns an empty array when input is missing or empty', () => {
    expect(extractUniqueSortedModels(undefined)).toEqual([])
    expect(extractUniqueSortedModels(null)).toEqual([])
    expect(extractUniqueSortedModels([])).toEqual([])
  })

  it('deduplicates, trims, filters empty entries, and sorts model names', () => {
    const models = extractUniqueSortedModels([
      { model_name: ' gpt-4o ' },
      { model_name: '' },
      { model_name: '   ' },
      { model_name: undefined },
      { model_name: 'claude-3-7-sonnet' },
      { model_name: 'gpt-4o' },
      { model_name: 'gemini-2.5-pro' },
    ])

    expect(models).toEqual([
      'claude-3-7-sonnet',
      'gemini-2.5-pro',
      'gpt-4o',
    ])
  })
})

describe('resolveDocsModels', () => {
  it('falls back to default example models when live list is empty', () => {
    expect(resolveDocsModels('', [])).toEqual({
      primaryModel: DEFAULT_PRIMARY_MODEL,
      claudeModel: DEFAULT_CLAUDE_MODEL,
      geminiModel: DEFAULT_GEMINI_MODEL,
      embeddingModel: DEFAULT_EMBEDDING_MODEL,
    })
  })

  it('auto-matches live Claude, Gemini, and embedding models while keeping the selected model', () => {
    const liveModels = [
      'claude-opus-4-20250514',
      'gemini-2.5-pro',
      'gpt-4.1',
      'text-embedding-3-large',
    ]

    expect(resolveDocsModels('gpt-4.1', liveModels)).toEqual({
      primaryModel: 'gpt-4.1',
      claudeModel: 'claude-opus-4-20250514',
      geminiModel: 'gemini-2.5-pro',
      embeddingModel: 'text-embedding-3-large',
    })
  })

  it('uses the selected model directly when it belongs to the Claude family', () => {
    const liveModels = [
      'claude-3-5-haiku',
      'claude-sonnet-4-20250514',
      'gpt-4o',
    ]

    const resolved = resolveDocsModels('claude-sonnet-4-20250514', liveModels)
    expect(resolved.primaryModel).toBe('claude-sonnet-4-20250514')
    expect(resolved.claudeModel).toBe('claude-sonnet-4-20250514')
    expect(resolved.geminiModel).toBe(DEFAULT_GEMINI_MODEL)
    expect(resolved.embeddingModel).toBe(DEFAULT_EMBEDDING_MODEL)
  })
})

describe('buildDocsSnippets', () => {
  it('updates all protocol and workflow snippets with the provided models', () => {
    const snippets = buildDocsSnippets('https://ai.internal.team', {
      model: 'gpt-4.1-mini',
      claudeModel: 'claude-opus-4-20250514',
      geminiModel: 'gemini-2.5-pro',
      embeddingModel: 'text-embedding-3-large',
    })

    expect(snippets.openaiTs).toContain("model: 'gpt-4.1-mini'")
    expect(snippets.openaiPy).toContain('model="gpt-4.1-mini"')
    expect(snippets.vercelAiSdk).toContain("model: torana('gpt-4.1-mini')")
    expect(snippets.codexCli).toContain('export OPENAI_MODEL="gpt-4.1-mini"')
    expect(snippets.claudeCode).toContain(
      'export ANTHROPIC_MODEL="claude-opus-4-20250514"'
    )
    expect(snippets.anthropicTs).toContain("model: 'claude-opus-4-20250514'")
    expect(snippets.workflowStream).toContain("model: 'gpt-4.1-mini'")
    expect(snippets.workflowStructured).toContain("model: 'gpt-4.1-mini'")
    expect(snippets.workflowVision).toContain("model: 'gpt-4.1-mini'")
    expect(snippets.workflowEmbeddings).toContain(
      "model: 'text-embedding-3-large'"
    )
    expect(snippets.curlChat).toContain('"model": "gpt-4.1-mini"')
    expect(snippets.curlResponses).toContain('"model": "gpt-4.1-mini"')
    expect(snippets.curlClaude).toContain('"model": "claude-opus-4-20250514"')
    expect(snippets.curlGemini).toContain(
      '/v1beta/models/gemini-2.5-pro:generateContent'
    )
  })
})

describe('buildClientConfigs', () => {
  it('defaults to the sk-... placeholder key and produces valid Cursor/Cline JSON', () => {
    const configs = buildClientConfigs('https://ai.internal.team', {
      model: 'gpt-4.1',
      claudeModel: 'claude-sonnet-4-20250514',
    })

    expect(configs.env).toContain('TORANA_BASE_URL=https://ai.internal.team/v1')
    expect(configs.env).toContain(`TORANA_API_KEY=${PLACEHOLDER_API_KEY}`)
    expect(configs.env).toContain('TORANA_MODEL=gpt-4.1')
    expect(configs.env).toContain('OPENAI_BASE_URL=https://ai.internal.team/v1')
    expect(configs.env).toContain(`OPENAI_API_KEY=${PLACEHOLDER_API_KEY}`)
    expect(configs.claudeCode).toContain(
      'export ANTHROPIC_BASE_URL="https://ai.internal.team"'
    )
    expect(configs.claudeCode).toContain(
      'export ANTHROPIC_MODEL="claude-sonnet-4-20250514"'
    )
    expect(configs.codexCli).toContain(
      'export OPENAI_BASE_URL="https://ai.internal.team/v1"'
    )

    const parsed = JSON.parse(configs.cursorCline) as Record<string, string>
    expect(parsed).toEqual({
      provider: 'openai-compatible',
      baseURL: 'https://ai.internal.team/v1',
      apiKey: PLACEHOLDER_API_KEY,
      model: 'gpt-4.1',
    })
  })

  it('populates a selected API key when explicitly provided', () => {
    const configs = buildClientConfigs('https://ai.internal.team', {
      model: 'gpt-4o',
      claudeModel: 'claude-sonnet-4-20250514',
      apiKey: 'sk-team-secret-123',
    })

    expect(configs.env).toContain('TORANA_API_KEY=sk-team-secret-123')
    expect(configs.claudeCode).toContain(
      'export ANTHROPIC_AUTH_TOKEN="sk-team-secret-123"'
    )
    expect(configs.codexCli).toContain(
      'export OPENAI_API_KEY="sk-team-secret-123"'
    )
    expect(JSON.parse(configs.cursorCline).apiKey).toBe('sk-team-secret-123')
  })
})
