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
export const DEFAULT_PRIMARY_MODEL = 'gpt-4o'
export const DEFAULT_CLAUDE_MODEL = 'claude-sonnet-4-20250514'
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash'
export const DEFAULT_EMBEDDING_MODEL = 'text-embedding-3-small'
export const PLACEHOLDER_API_KEY = 'sk-...'

export const DEFAULT_DOCS_MODELS = [
  DEFAULT_PRIMARY_MODEL,
  DEFAULT_CLAUDE_MODEL,
  DEFAULT_GEMINI_MODEL,
] as const

export interface ResolvedDocsModels {
  primaryModel: string
  claudeModel: string
  geminiModel: string
  embeddingModel: string
}

export interface DocsSnippetOptions {
  model?: string
  claudeModel?: string
  geminiModel?: string
  embeddingModel?: string
  apiKey?: string
}

export interface ClientConfigOptions {
  model?: string
  claudeModel?: string
  apiKey?: string
}

export function extractUniqueSortedModels(
  items: readonly { model_name?: string | null }[] | null | undefined
): string[] {
  if (!Array.isArray(items) || items.length === 0) return []

  const unique = new Set<string>()
  for (const item of items) {
    if (typeof item?.model_name !== 'string') continue
    const trimmed = item.model_name.trim()
    if (trimmed.length > 0) unique.add(trimmed)
  }

  return [...unique].sort((a, b) => a.localeCompare(b))
}

function matchModelByPattern(
  primaryModel: string,
  liveModels: readonly string[],
  pattern: RegExp,
  fallback: string
): string {
  if (pattern.test(primaryModel)) return primaryModel
  const matched = liveModels.find((name) => pattern.test(name))
  return matched ?? fallback
}

export function resolveDocsModels(
  selectedModel: string,
  liveModels: readonly string[]
): ResolvedDocsModels {
  const trimmed = selectedModel.trim()
  const primaryModel = trimmed || liveModels[0] || DEFAULT_PRIMARY_MODEL

  return {
    primaryModel,
    claudeModel: matchModelByPattern(
      primaryModel,
      liveModels,
      /claude/i,
      DEFAULT_CLAUDE_MODEL
    ),
    geminiModel: matchModelByPattern(
      primaryModel,
      liveModels,
      /gemini/i,
      DEFAULT_GEMINI_MODEL
    ),
    embeddingModel: matchModelByPattern(
      primaryModel,
      liveModels,
      /embed/i,
      DEFAULT_EMBEDDING_MODEL
    ),
  }
}

function escapeSingleQuoted(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")
}

function escapeDoubleQuoted(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('"', '\\"')
    .replaceAll('$', '\\$')
    .replaceAll('`', '\\`')
}

function escapeJsonValue(value: string): string {
  return JSON.stringify(value).slice(1, -1)
}

export function buildDocsSnippets(
  origin: string,
  options?: DocsSnippetOptions
) {
  const baseV1 = `${origin}/v1`
  const model = options?.model?.trim() || DEFAULT_PRIMARY_MODEL
  const claudeModel = options?.claudeModel?.trim() || DEFAULT_CLAUDE_MODEL
  const geminiModel = options?.geminiModel?.trim() || DEFAULT_GEMINI_MODEL
  const embeddingModel =
    options?.embeddingModel?.trim() || DEFAULT_EMBEDDING_MODEL
  const apiKey = options?.apiKey?.trim() || PLACEHOLDER_API_KEY

  const singleModel = escapeSingleQuoted(model)
  const singleClaudeModel = escapeSingleQuoted(claudeModel)
  const singleEmbeddingModel = escapeSingleQuoted(embeddingModel)
  const jsonModel = escapeJsonValue(model)
  const jsonClaudeModel = escapeJsonValue(claudeModel)
  const shellOrigin = escapeDoubleQuoted(origin)
  const shellBaseV1 = escapeDoubleQuoted(baseV1)
  const shellApiKey = escapeDoubleQuoted(apiKey)
  const shellModel = escapeDoubleQuoted(model)
  const shellClaudeModel = escapeDoubleQuoted(claudeModel)

  return {
    openaiTs: `import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${escapeSingleQuoted(baseV1)}',
})

const res = await client.chat.completions.create({
  model: '${singleModel}',
  messages: [{ role: 'user', content: 'Hello from Torana' }],
})

console.log(res.choices[0]?.message.content)`,

    openaiPy: `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["TORANA_API_KEY"],
    base_url="${escapeJsonValue(baseV1)}",
)

res = client.chat.completions.create(
    model="${jsonModel}",
    messages=[{"role": "user", "content": "Hello from Torana"}],
)

print(res.choices[0].message.content)`,

    claudeCode: `# Add to ~/.zshrc, ~/.bashrc, or your shell profile
export ANTHROPIC_BASE_URL="${shellOrigin}"
export ANTHROPIC_AUTH_TOKEN="${shellApiKey}"
export ANTHROPIC_MODEL="${shellClaudeModel}"

# Run Claude Code against Torana
claude`,

    codexCli: `# OpenAI-compatible CLI tools (Codex CLI, Aider, llm, etc.)
export OPENAI_BASE_URL="${shellBaseV1}"
export OPENAI_API_KEY="${shellApiKey}"
export OPENAI_MODEL="${shellModel}"`,

    anthropicTs: `import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${escapeSingleQuoted(origin)}',
})

const message = await client.messages.create({
  model: '${singleClaudeModel}',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hello from Torana' }],
})`,

    vercelAiSdk: `import { createOpenAI } from '@ai-sdk/openai'
import { generateText } from 'ai'

const torana = createOpenAI({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${escapeSingleQuoted(baseV1)}',
})

const { text } = await generateText({
  model: torana('${singleModel}'),
  prompt: 'Explain prompt caching in two sentences.',
})`,

    workflowStream: `import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${escapeSingleQuoted(baseV1)}',
})

const stream = await client.chat.completions.create({
  model: '${singleModel}',
  stream: true,
  messages: [{ role: 'user', content: 'Write a short release checklist.' }],
})

for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? '')
}`,

    workflowStructured: `const res = await client.chat.completions.create({
  model: '${singleModel}',
  response_format: {
    type: 'json_schema',
    json_schema: {
      name: 'triage',
      strict: true,
      schema: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['low', 'medium', 'high'] },
          summary: { type: 'string' },
        },
        required: ['severity', 'summary'],
        additionalProperties: false,
      },
    },
  },
  messages: [{ role: 'user', content: 'Checkout returns 502 after login.' }],
})`,

    workflowVision: `const res = await client.chat.completions.create({
  model: '${singleModel}',
  messages: [
    {
      role: 'user',
      content: [
        { type: 'text', text: 'Extract the error message from this screenshot.' },
        { type: 'image_url', image_url: { url: 'data:image/png;base64,...' } },
      ],
    },
  ],
})`,

    workflowEmbeddings: `const res = await client.embeddings.create({
  model: '${singleEmbeddingModel}',
  input: ['How do I rotate my API key?', 'Supported endpoints'],
})

console.log(res.data[0].embedding.length)`,

    curlChat: `curl -X POST "${shellBaseV1}/chat/completions" \\
  -H "Authorization: Bearer ${shellApiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${jsonModel}",
    "messages": [{ "role": "user", "content": "Hello" }]
  }'`,

    curlResponses: `curl -X POST "${shellBaseV1}/responses" \\
  -H "Authorization: Bearer ${shellApiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${jsonModel}",
    "input": "Summarize the latest release notes."
  }'`,

    curlClaude: `curl -X POST "${shellOrigin}/v1/messages" \\
  -H "x-api-key: ${shellApiKey}" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${jsonClaudeModel}",
    "max_tokens": 1024,
    "messages": [{ "role": "user", "content": "Hello" }]
  }'`,

    curlGemini: `curl -X POST "${shellOrigin}/v1beta/models/${escapeDoubleQuoted(geminiModel)}:generateContent" \\
  -H "x-goog-api-key: ${shellApiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "contents": [{ "role": "user", "parts": [{ "text": "Hello" }] }]
  }'`,

    curlModels: `curl "${shellBaseV1}/models" \\
  -H "Authorization: Bearer ${shellApiKey}"`,
  }
}

export function buildClientConfigs(
  origin: string,
  options?: ClientConfigOptions
) {
  const baseV1 = `${origin}/v1`
  const model = options?.model?.trim() || DEFAULT_PRIMARY_MODEL
  const claudeModel = options?.claudeModel?.trim() || DEFAULT_CLAUDE_MODEL
  const apiKey = options?.apiKey?.trim() || PLACEHOLDER_API_KEY

  const shellOrigin = escapeDoubleQuoted(origin)
  const shellBaseV1 = escapeDoubleQuoted(baseV1)
  const shellApiKey = escapeDoubleQuoted(apiKey)
  const shellModel = escapeDoubleQuoted(model)
  const shellClaudeModel = escapeDoubleQuoted(claudeModel)

  return {
    env: `TORANA_BASE_URL=${baseV1}
TORANA_API_KEY=${apiKey}
TORANA_MODEL=${model}

OPENAI_BASE_URL=${baseV1}
OPENAI_API_KEY=${apiKey}`,

    claudeCode: `export ANTHROPIC_BASE_URL="${shellOrigin}"
export ANTHROPIC_AUTH_TOKEN="${shellApiKey}"
export ANTHROPIC_MODEL="${shellClaudeModel}"`,

    codexCli: `export OPENAI_BASE_URL="${shellBaseV1}"
export OPENAI_API_KEY="${shellApiKey}"
export OPENAI_MODEL="${shellModel}"`,

    cursorCline: JSON.stringify(
      {
        provider: 'openai-compatible',
        baseURL: baseV1,
        apiKey,
        model,
      },
      null,
      2
    ),
  }
}

export type DocsSnippets = ReturnType<typeof buildDocsSnippets>
export type ClientConfigs = ReturnType<typeof buildClientConfigs>
