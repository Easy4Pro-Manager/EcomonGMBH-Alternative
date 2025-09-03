import { getRedisClient } from './_redis-client.js'
import { verifyToken } from './auth/auth.js'
import crypto from 'crypto'

export default async function handler(req, res) {
  let redis
  try {
    redis = await getRedisClient()
  } catch (error) {
    console.error('Redis connection failed in translate:', error)
    return res.status(500).json({ message: 'Database connection error' })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).end(`Method ${req.method} Not Allowed`)
  }

  try {
    await verifyToken(req)
  } catch (error) {
    return res.status(error.statusCode || 401).json({ message: error.message })
  }

  const { text, sourceLang, targetLang, isHtml = false, fieldType = 'text' } = req.body

  if (!text || !sourceLang || !targetLang) {
    return res
      .status(400)
      .json({ message: 'Missing required fields: text, sourceLang, targetLang' })
  }

  if (!text.trim() || (fieldType === 'keywords' && text === '')) {
    return res.status(200).json({ translatedText: '' })
  }

  const cacheKey = `translation:${crypto
    .createHash('md5')
    .update(`${text}:${sourceLang}:${targetLang}:${isHtml}:${fieldType}`)
    .digest('hex')}`

  try {
    const cachedTranslation = await redis.get(cacheKey)
    if (cachedTranslation) {
      return res.status(200).json({ translatedText: cachedTranslation })
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY
    if (!OPENAI_API_KEY) {
      console.error('OpenAI API key not configured')
      return res.status(500).json({ message: 'Translation service not configured' })
    }

    let cleanedText = text
    const prompt = isHtml
      ? `You are a precise HTML translator. Your task is to translate ONLY the text content within HTML tags from ${sourceLang} to ${targetLang}, while preserving the exact HTML structure.

CRITICAL RULES:
1. Translate ONLY the visible text content between HTML tags
2. DO NOT modify, translate, or change any HTML tags, attributes, or URLs
3. Keep all HTML tags exactly as they appear in the original
4. Preserve all attributes (href, target, rel, style, etc.) exactly as provided
5. Do not add, remove, or modify any HTML structure
6. Maintain exact spacing, line breaks, and formatting within the HTML
7. Only translate human-readable text content

Original HTML to translate:
${cleanedText}

Return only the HTML with translated text content, keeping all HTML tags and attributes identical to the original.`
      : `Translate the following comma-separated keywords from ${sourceLang} to ${targetLang}, maintaining the comma-separated format and ensuring precise, SEO-friendly translations. Return only the translated keywords. Original keywords: ${text}`

    const systemMessage = isHtml
      ? `You are a precise HTML translator. Translate only the text content within HTML tags while preserving the exact HTML structure. Do not modify any HTML tags, attributes, or URLs. Keep all formatting, spacing, and structure identical to the original.`
      : `You are a keyword translator. Translate comma-separated keywords while maintaining the exact format.`

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: systemMessage,
          },
          { role: 'user', content: prompt },
        ],
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      console.error('OpenAI API error:', data.error)
      return res.status(500).json({ message: data.error?.message || 'Translation service error' })
    }

    let translatedText = data.choices[0].message.content.trim()
    translatedText = translatedText.replace(/^```html\s*\n([\s\S]*?)\n```$/gm, '$1').trim()
    translatedText = translatedText.replace(/^```\s*\n([\s\S]*?)\n```$/gm, '$1').trim()

    if (isHtml) {
      try {
        translatedText = processHtmlContent(translatedText)
      } catch (htmlError) {
        console.error('HTML processing error:', htmlError)
        translatedText = translatedText || '<p style="font-size: 14px;"></p>'
      }
    }

    await redis.setEx(cacheKey, 86400, translatedText)

    res.status(200).json({ translatedText })
  } catch (error) {
    console.error('Translation error:', error)
    res.status(500).json({ message: 'Translation failed' })
  }
}

function processHtmlContent(html) {
  if (!html) return '<p style="font-size: 14px;"></p>'

  let processed = html

  processed = processed.replace(/<a\s+[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/gi, (match, href) => {
    const cleanHref = href.split('?')[0].replace(/\+[0-9]+/g, '')
    const finalHref = cleanHref.startsWith('http') ? cleanHref : `https://${cleanHref}`
    return `<a href="${finalHref}">`
  })

  processed = processed.replace(/<(\w+)(?:\s+[^>]*)?>/gi, (match, tag) => {
    tag = tag.toLowerCase()
    const allowedTags = ['p', 'b', 'u', 'a', 'ul', 'ol', 'li', 'br']

    if (!allowedTags.includes(tag)) {
      return ''
    }

    if (tag === 'p') {
      return '<p style="font-size: 14px;">'
    } else if (tag === 'a') {
      const hrefMatch = match.match(/href\s*=\s*["']([^"']+)["']/i)
      if (hrefMatch) {
        return `<a href="${hrefMatch[1]}">`
      }
      return '<a>'
    } else {
      return `<${tag}>`
    }
  })

  processed = processed.replace(/<\/(\w+)>/gi, (match, tag) => {
    tag = tag.toLowerCase()
    const allowedTags = ['p', 'b', 'u', 'a', 'ul', 'ol', 'li', 'br']
    return allowedTags.includes(tag) ? match : ''
  })

  return processed || '<p style="font-size: 14px;"></p>'
}
