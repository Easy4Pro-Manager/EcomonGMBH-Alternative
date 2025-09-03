import { getRedisClient } from './_redis-client.js'
import sgMail from '@sendgrid/mail'
import { verifyToken } from './auth/auth.js'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)
const FROM_EMAIL = process.env.NEWSLETTER_EMAIL || ''
const SUBSCRIBERS_KEY = 'newsletter_subscribers'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).end(`Method ${req.method} Not Allowed`)
  }

  try {
    await verifyToken(req)

    const redis = await getRedisClient()

    const { subject, htmlContent } = req.body

    if (!subject || !htmlContent) {
      return res.status(400).json({ message: 'Subject and content are required' })
    }

    const subscribers = await redis.sMembers(SUBSCRIBERS_KEY)

    if (!subscribers || subscribers.length === 0) {
      return res.status(400).json({ message: 'No subscribers to send to.' })
    }

    const msg = {
      to: subscribers,
      from: FROM_EMAIL,
      subject: subject,
      html: htmlContent,
    }

    await sgMail.sendMultiple(msg)
    res.status(200).json({ message: 'Newsletter sent successfully!' })
  } catch (error) {
    console.error('Error sending newsletter:', error)
    const statusCode = error.statusCode || 500
    const message = error.message || 'Error sending newsletter'
    return res.status(statusCode).json({ message })
  }
}
