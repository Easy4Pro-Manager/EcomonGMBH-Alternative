import { getRedisClient } from './_redis-client.js'

const SUBSCRIBERS_KEY = 'newsletter_subscribers'

export default async function handler(req, res) {
  let redis
  try {
    redis = await getRedisClient()
  } catch (error) {
    console.error('Redis connection failed in subscribe-newsletter:', error)
    return res.status(500).json({ message: 'Database connection error' })
  }

  if (req.method === 'POST') {
    const { email } = req.body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Invalid email address' })
    }

    try {
      const isMember = await redis.sIsMember(SUBSCRIBERS_KEY, email)
      if (isMember) {
        return res.status(200).json({ message: 'Email already subscribed' })
      }
      await redis.sAdd(SUBSCRIBERS_KEY, email)
      res.status(200).json({ message: 'Successfully subscribed!' })
    } catch (error) {
      console.error('Error subscribing email with Redis:', error)
      res.status(500).json({ message: 'Error subscribing email' })
    }
  } else {
    res.setHeader('Allow', ['POST'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}
