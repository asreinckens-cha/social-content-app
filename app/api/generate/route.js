import { NextResponse } from 'next/server'
import { generateAllPosts } from '@/lib/ai'
import {
  extractFromUrl,
  extractFromPdf,
  extractFromDocx,
} from '@/lib/content-extractor'

export async function POST(request) {
  try {
    const formData = await request.formData()

    const inputType = formData.get('inputType')
    const tone = formData.get('tone') || 'professional'
    const linkedinLength = formData.get('linkedinLength') || 'medium'
    const twitterLength = formData.get('twitterLength') || 'short'
    const redditLength = formData.get('redditLength') || 'medium'

    let content = ''

    if (inputType === 'text') {
      content = formData.get('text') || ''
    } else if (inputType === 'url') {
      const url = formData.get('url')
      if (!url) {
        return NextResponse.json({ error: 'No URL provided' }, { status: 400 })
      }
      content = await extractFromUrl(url)
    } else if (inputType === 'file') {
      const file = formData.get('file')
      if (!file) {
        return NextResponse.json({ error: 'No file provided' }, { status: 400 })
      }
      const buffer = Buffer.from(await file.arrayBuffer())
      const name = file.name.toLowerCase()

      if (name.endsWith('.pdf')) {
        content = await extractFromPdf(buffer)
      } else if (name.endsWith('.docx') || name.endsWith('.doc')) {
        content = await extractFromDocx(buffer)
      } else {
        return NextResponse.json(
          { error: 'Unsupported file type. Please upload a PDF or Word (.docx) file.' },
          { status: 400 }
        )
      }
    } else {
      return NextResponse.json({ error: 'Invalid input type' }, { status: 400 })
    }

    if (!content || content.trim().length < 50) {
      return NextResponse.json(
        { error: 'Not enough content found. Please provide at least a paragraph of text.' },
        { status: 400 }
      )
    }

    const posts = await generateAllPosts({
      content,
      tone,
      lengths: {
        linkedin: linkedinLength,
        twitter: twitterLength,
        reddit: redditLength,
      },
    })

    // Return posts + the extracted content (needed for single-post regeneration)
    return NextResponse.json({ posts, content })
  } catch (error) {
    console.error('[/api/generate]', error)
    return NextResponse.json(
      { error: error.message || 'Something went wrong' },
      { status: 500 }
    )
  }
}
