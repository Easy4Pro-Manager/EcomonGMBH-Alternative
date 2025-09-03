// Rate limiting configuration
const RATE_LIMIT = {
  windowMs: 15 * 60 * 1000, // 15 minutes in milliseconds
  maxAttempts: 4, // Max 4 attempts per window
  blockDuration: 30 * 60 * 1000, // Block for 30 minutes in milliseconds
}

const RATE_LIMIT_PREFIX = 'rate_limit:'

export function getClientIP(req) {
  return (
    req.headers['x-forwarded-for'] ||
    req.headers['x-real-ip'] ||
    req.connection.remoteAddress ||
    req.socket.remoteAddress ||
    (req.connection.socket ? req.connection.socket.remoteAddress : null) ||
    '127.0.0.1'
  )
}

/**
 * Checks if a client is rate-limited.
 * @param {object} redis - The Redis client instance.
 * @param {string} clientIP - The IP of the client.
 * @returns {Promise<object>} - The rate limit status.
 */
export async function isRateLimited(redis, clientIP) {
  const now = Date.now()
  const key = `${RATE_LIMIT_PREFIX}${clientIP}`

  const clientDataJSON = await redis.get(key)
  let clientData

  if (clientDataJSON) {
    clientData = JSON.parse(clientDataJSON)
  } else {
    return { limited: false, remaining: RATE_LIMIT.maxAttempts }
  }

  // If client is currently blocked
  if (clientData.blockedUntil && now < clientData.blockedUntil) {
    return {
      limited: true,
      remaining: 0,
      resetTime: clientData.blockedUntil,
      message: `Too many failed attempts. Try again after ${new Date(
        clientData.blockedUntil,
      ).toLocaleTimeString()}`,
    }
  }

  if (now - clientData.windowStart > RATE_LIMIT.windowMs) {
    return { limited: false, remaining: RATE_LIMIT.maxAttempts }
  }

  const remaining = RATE_LIMIT.maxAttempts - clientData.attempts
  return {
    limited: clientData.attempts >= RATE_LIMIT.maxAttempts,
    remaining: remaining > 0 ? remaining : 0,
  }
}

/**
 * Records a login attempt and updates the client's status in Redis.
 * @param {object} redis - The Redis client instance.
 * @param {string} clientIP - The IP of the client.
 * @param {boolean} success - Whether the login attempt was successful.
 */
export async function recordAttempt(redis, clientIP, success) {
  const now = Date.now()
  const key = `${RATE_LIMIT_PREFIX}${clientIP}`

  const clientDataJSON = await redis.get(key)
  let clientData

  if (clientDataJSON) {
    clientData = JSON.parse(clientDataJSON)
    if (now - clientData.windowStart > RATE_LIMIT.windowMs) {
      clientData.attempts = 0
      clientData.windowStart = now
      clientData.blockedUntil = null
    }
  } else {
    clientData = {
      attempts: 0,
      windowStart: now,
      blockedUntil: null,
    }
  }

  if (success) {
    await redis.del(key)
    return
  }

  // On failed attempt:
  clientData.attempts++

  if (clientData.attempts >= RATE_LIMIT.maxAttempts) {
    clientData.blockedUntil = now + RATE_LIMIT.blockDuration
  }

  // Save the updated data back to Redis.
  // We set an expiry (TTL) on the key. This automatically cleans up old records.
  // The TTL should be longer than the block duration to be safe.
  const ttlInSeconds = Math.ceil((RATE_LIMIT.blockDuration + RATE_LIMIT.windowMs) / 1000)
  await redis.set(key, JSON.stringify(clientData), 'EX', ttlInSeconds)
}
