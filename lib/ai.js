import Anthropic from '@anthropic-ai/sdk'
import { buildGeneratePrompt, buildRegeneratePrompt } from './prompts'

function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error(
      'ANTHROPIC_API_KEY is not set. Add it to your .env file.'
    )
  }
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
}

// Strip markdown code fences if Claude wraps the JSON in them,
// then find and parse the JSON object.
function parseJsonResponse(text) {
  const stripped = text
    .replace(/^```(?:json)?\s*/m, '')
    .replace(/\s*```$/m, '')
    .trim()
  const match = stripped.match(/\{[\s\S]*\}/)
  if (!match) {
    throw new Error(
      'The AI returned an unexpected format. Please try again.'
    )
  }
  return JSON.parse(match[0])
}

// Generate all posts for all platforms in one API call
export async function generateAllPosts({ content, tone, lengths }) {
  const client = getClient()
  const prompt = buildGeneratePrompt({ content, tone, lengths })

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    messages: [{ role: 'user', content: prompt }],
  })

  return parseJsonResponse(message.content[0].text)
}

// Generate a single new variation for one post slot
export async function regeneratePost({
  content,
  platform,
  tone,
  length,
  existingPosts,
}) {
  const client = getClient()
  const prompt = buildRegeneratePrompt({
    content,
    platform,
    tone,
    length,
    existingPosts,
  })

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  })

  return parseJsonResponse(message.content[0].text)
}
