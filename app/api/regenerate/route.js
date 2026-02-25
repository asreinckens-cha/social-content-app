import { NextResponse } from 'next/server'
import { regeneratePost } from '@/lib/ai'

export async function POST(request) {
  try {
    const body = await request.json()
    const { content, platform, tone, length, existingPosts } = body

    if (!content || !platform || !tone || !length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const post = await regeneratePost({
      content,
      platform,
      tone,
      length,
      existingPosts: existingPosts || [],
    })

    return NextResponse.json({ post })
  } catch (error) {
    console.error('[/api/regenerate]', error)
    return NextResponse.json(
      { error: error.message || 'Something went wrong' },
      { status: 500 }
    )
  }
}
