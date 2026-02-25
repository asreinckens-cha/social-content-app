import axios from 'axios'
import { load } from 'cheerio'

// Fetch a URL and extract the main readable text from the HTML
export async function extractFromUrl(url) {
  let response
  try {
    response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml',
      },
      timeout: 12000,
      responseType: 'text',
    })
  } catch (err) {
    throw new Error(`Could not fetch the URL: ${err.message}`)
  }

  const $ = load(response.data)

  // Remove boilerplate elements
  $('script, style, nav, footer, header, aside, iframe, .ad, .advertisement').remove()

  // Try common content selectors from most to least specific
  const candidates = [
    'article',
    '[role="main"]',
    'main',
    '.post-content',
    '.entry-content',
    '.article-body',
    '.story-body',
    '#content',
    '.content',
  ]

  let text = ''
  for (const selector of candidates) {
    const el = $(selector)
    if (el.length) {
      const candidate = el.text().trim()
      if (candidate.length > 300) {
        text = candidate
        break
      }
    }
  }

  // Fall back to full body if nothing specific found
  if (!text) text = $('body').text()

  return text.replace(/\s+/g, ' ').trim().slice(0, 15000)
}

// Parse text from a PDF buffer
export async function extractFromPdf(buffer) {
  try {
    // Using the lib sub-path avoids a test-file lookup bug in pdf-parse
    const pdfParse = (await import('pdf-parse/lib/pdf-parse.js')).default
    const data = await pdfParse(buffer)
    return data.text.replace(/\s+/g, ' ').trim().slice(0, 15000)
  } catch (err) {
    throw new Error(`Could not read PDF: ${err.message}`)
  }
}

// Parse text from a Word (.docx) buffer
export async function extractFromDocx(buffer) {
  try {
    const mammoth = await import('mammoth')
    const result = await mammoth.extractRawText({ buffer })
    return result.value.replace(/\s+/g, ' ').trim().slice(0, 15000)
  } catch (err) {
    throw new Error(`Could not read Word document: ${err.message}`)
  }
}
