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
export function buildDocsSnippets(origin: string) {
  const baseV1 = `${origin}/v1`

  return {
    openaiTs: `import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${baseV1}',
})

const res = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [{ role: 'user', content: 'Hello from Torana' }],
})

console.log(res.choices[0]?.message.content)`,

    openaiPy: `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["TORANA_API_KEY"],
    base_url="${baseV1}",
)

res = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello from Torana"}],
)

print(res.choices[0].message.content)`,

    claudeCode: `# Add to ~/.zshrc, ~/.bashrc, or your shell profile
export ANTHROPIC_BASE_URL="${origin}"
export ANTHROPIC_AUTH_TOKEN="sk-..."

# Run Claude Code against Torana
claude`,

    codexCli: `# OpenAI-compatible CLI tools (Codex CLI, Aider, llm, etc.)
export OPENAI_BASE_URL="${baseV1}"
export OPENAI_API_KEY="sk-..."`,

    anthropicTs: `import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${origin}',
})

const message = await client.messages.create({
  model: 'claude-sonnet-4-20250514',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hello from Torana' }],
})`,

    vercelAiSdk: `import { createOpenAI } from '@ai-sdk/openai'
import { generateText } from 'ai'

const torana = createOpenAI({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${baseV1}',
})

const { text } = await generateText({
  model: torana('gpt-4o'),
  prompt: 'Explain prompt caching in two sentences.',
})`,

    workflowStream: `import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.TORANA_API_KEY,
  baseURL: '${baseV1}',
})

const stream = await client.chat.completions.create({
  model: 'gpt-4o',
  stream: true,
  messages: [{ role: 'user', content: 'Write a short release checklist.' }],
})

for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? '')
}`,

    workflowStructured: `const res = await client.chat.completions.create({
  model: 'gpt-4o',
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
  model: 'gpt-4o',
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
  model: 'text-embedding-3-small',
  input: ['How do I rotate my API key?', 'Supported endpoints'],
})

console.log(res.data[0].embedding.length)`,

    curlChat: `curl -X POST "${baseV1}/chat/completions" \\
  -H "Authorization: Bearer sk-..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o",
    "messages": [{ "role": "user", "content": "Hello" }]
  }'`,

    curlResponses: `curl -X POST "${baseV1}/responses" \\
  -H "Authorization: Bearer sk-..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o",
    "input": "Summarize the latest release notes."
  }'`,

    curlClaude: `curl -X POST "${origin}/v1/messages" \\
  -H "x-api-key: sk-..." \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet-4-20250514",
    "max_tokens": 1024,
    "messages": [{ "role": "user", "content": "Hello" }]
  }'`,

    curlGemini: `curl -X POST "${origin}/v1beta/models/gemini-2.5-flash:generateContent" \\
  -H "x-goog-api-key: sk-..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "contents": [{ "role": "user", "parts": [{ "text": "Hello" }] }]
  }'`,

    curlModels: `curl "${baseV1}/models" \\
  -H "Authorization: Bearer sk-..."`,
  }
}

export type DocsSnippets = ReturnType<typeof buildDocsSnippets>
