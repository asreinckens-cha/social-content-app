// Platform-specific rules for length and format
const PLATFORM_RULES = {
  linkedin: {
    short: 'Keep the post under 150 words. Punchy and impactful.',
    medium: 'Write 150–300 words. Provide context and insight.',
    long: 'Write 300–500 words. In-depth with clear structure.',
    hashtagCount: '3–5 relevant professional hashtags',
    formatNote:
      'Use line breaks for readability. Put hashtags on a new line at the very end.',
  },
  twitter: {
    short:
      'Maximum 180 characters for the text (hashtags added after — total must stay under 280 chars).',
    medium:
      'Keep the text between 150–210 characters. Leave room for 1–2 hashtags.',
    long: 'Up to 240 characters of text, leaving space for hashtags. Total must not exceed 280 characters.',
    hashtagCount: '1–2 hashtags only',
    formatNote:
      'Be punchy and direct. Hook the reader in the first few words. Hashtags at the end.',
  },
  reddit: {
    short:
      'Write a concise title (max 10 words) and a 2–3 sentence body.',
    medium:
      'Write a clear title and 1–2 short paragraphs in the body.',
    long: 'Write a descriptive title and 2–3 well-structured paragraphs in the body.',
    hashtagCount: 'No hashtags — Reddit does not use them',
    formatNote:
      'Sound like a real person starting a discussion, not a marketer. Provide a separate "title" and "body".',
  },
}

const TONE_DESCRIPTIONS = {
  professional:
    'authoritative, data-driven, and polished — sounds like an expert sharing genuine insight',
  casual:
    'warm, conversational, and approachable — sounds like a knowledgeable friend talking',
  provocative:
    'bold, contrarian, and thought-provoking — challenges conventional wisdom or stirs debate',
  storytelling:
    'narrative-driven and emotionally resonant — draws the reader in with a story arc',
}

export function buildGeneratePrompt({ content, tone, lengths }) {
  const toneDesc =
    TONE_DESCRIPTIONS[tone] || TONE_DESCRIPTIONS.professional

  const platformSections = Object.entries(lengths)
    .map(([platform, length]) => {
      const rules = PLATFORM_RULES[platform]
      return `**${platform.toUpperCase()}**
- Length: ${rules[length]}
- Hashtags: ${rules.hashtagCount}
- Format: ${rules.formatNote}`
    })
    .join('\n\n')

  return `You are an expert social media strategist. Your task is to repurpose the provided long-form content into engaging social media posts.

## SOURCE CONTENT:
${content}

## TONE FOR ALL POSTS:
${toneDesc}

## PLATFORM REQUIREMENTS:
${platformSections}

## TASK:
Generate exactly 3 distinct variations for each platform (LinkedIn, Twitter, Reddit). Each variation must feel meaningfully different — different angle, hook, or structure.

## CRITICAL: Return ONLY valid JSON with this exact structure (no markdown, no explanation, no code blocks):
{
  "linkedin": [
    { "text": "full post text here", "hashtags": ["#Tag1", "#Tag2"] },
    { "text": "full post text here", "hashtags": ["#Tag1", "#Tag2"] },
    { "text": "full post text here", "hashtags": ["#Tag1", "#Tag2"] }
  ],
  "twitter": [
    { "text": "tweet text here", "hashtags": ["#tag1"] },
    { "text": "tweet text here", "hashtags": ["#tag1", "#tag2"] },
    { "text": "tweet text here", "hashtags": ["#tag1"] }
  ],
  "reddit": [
    { "title": "Post title here", "text": "Body text here", "hashtags": [] },
    { "title": "Post title here", "text": "Body text here", "hashtags": [] },
    { "title": "Post title here", "text": "Body text here", "hashtags": [] }
  ]
}`
}

export function buildRegeneratePrompt({
  content,
  platform,
  tone,
  length,
  existingPosts,
}) {
  const rules = PLATFORM_RULES[platform]
  const toneDesc =
    TONE_DESCRIPTIONS[tone] || TONE_DESCRIPTIONS.professional

  const existingList = existingPosts
    .map((p, i) => `Variation ${i + 1}: "${p.text || ''}"`)
    .join('\n')

  const formatExample =
    platform === 'reddit'
      ? '{ "title": "...", "text": "...", "hashtags": [] }'
      : '{ "text": "...", "hashtags": ["#Tag1", "#Tag2"] }'

  return `You are an expert social media strategist. Generate ONE new ${platform} post variation based on the source content below.

## SOURCE CONTENT:
${content}

## REQUIREMENTS:
- Platform: ${platform}
- Tone: ${toneDesc}
- Length: ${rules[length]}
- Hashtags: ${rules.hashtagCount}
- Format: ${rules.formatNote}

## EXISTING VARIATIONS (do NOT repeat or closely resemble these):
${existingList}

## CRITICAL: Return ONLY valid JSON with this exact structure (no markdown, no explanation):
${formatExample}`
}
