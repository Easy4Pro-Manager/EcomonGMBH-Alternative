import jwt from 'jsonwebtoken'
import { getRedisClient } from '../_redis-client.js'
import { getClientIP, isRateLimited, recordAttempt } from './rate-limiter.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  let redis
  try {
    redis = await getRedisClient()
  } catch (error) {
    console.error('Redis connection error:', error)
    return res.status(500).json({ message: 'Database connection error' })
  }

  const clientIP = getClientIP(req)
  const { password } = req.body

  const rateLimitStatus = await isRateLimited(redis, clientIP)
  if (rateLimitStatus.limited) {
    console.log(`Rate limited login attempt from ${clientIP}`)
    res.setHeader('Retry-After', Math.ceil((rateLimitStatus.resetTime - Date.now()) / 1000))
    return res.status(429).json({
      success: false,
      message: rateLimitStatus.message,
      rateLimited: true,
      resetTime: rateLimitStatus.resetTime,
    })
  }

  const correctPassword = process.env.ADMIN_PASSWORD
  if (!correctPassword) {
    console.error('ADMIN_PASSWORD environment variable is not set.')
    return res.status(500).json({ message: 'Server configuration error' })
  }

  const isValidPassword = password === correctPassword

  await recordAttempt(redis, clientIP, isValidPassword)

  if (isValidPassword) {
    const payload = {
      sub: 'admin-user',
      iss: 'easy4pro',
      role: 'admin',
    }
    const secretKey = process.env.JWT_SECRET
    if (!secretKey) {
      console.error('JWT_SECRET environment variable is not set.')
      return res.status(500).json({ message: 'Server configuration error: JWT secret missing.' })
    }
    const token = jwt.sign(payload, secretKey, { expiresIn: '1d' })
    return res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token: token,
    })
  } else {
    const updatedStatus = await isRateLimited(redis, clientIP)

    console.log(
      `Failed login attempt from ${clientIP}. Remaining attempts: ${updatedStatus.remaining}`,
    )

    return res.status(401).json({
      success: false,
      message: `Invalid password. ${updatedStatus.remaining} attempts remaining.`,
      attemptsRemaining: updatedStatus.remaining,
    })
  }
}
